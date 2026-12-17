import crypto from 'crypto';
import { getDb } from '../_lib/db.js';
import { hashToken, readJsonBody } from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const recoveryKey = String(body.recoveryKey || '').trim();
    const expectedKey = String(process.env.ADMIN_RECOVERY_KEY || '').trim();

    if (!expectedKey) {
      return res.status(500).json({
        ok: false,
        error: 'ADMIN_RECOVERY_KEY is not configured in environment variables.'
      });
    }

    if (!email || !recoveryKey) {
      return res.status(400).json({ ok: false, error: 'Email and recovery key are required.' });
    }

    const keyBuf = Buffer.from(recoveryKey);
    const expBuf = Buffer.from(expectedKey);
    if (keyBuf.length !== expBuf.length || !crypto.timingSafeEqual(keyBuf, expBuf)) {
      return res.status(401).json({ ok: false, error: 'Invalid email or recovery key.' });
    }

    const db = await getDb();
    const admins = db.collection('admins');
    const admin = await admins.findOne({ email });
    if (!admin) {
      return res.status(401).json({ ok: false, error: 'Invalid email or recovery key.' });
    }

    const rawToken = crypto.randomBytes(24).toString('hex');
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    await admins.updateOne(
      { _id: admin._id },
      {
        $set: {
          resetTokenHash: hashToken(rawToken),
          resetTokenExpiresAt: expiresAt,
          updatedAt: new Date()
        }
      }
    );

    return res.status(200).json({
      ok: true,
      resetToken: rawToken
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ ok: false, error: 'Unable to verify recovery request.' });
  }
}

