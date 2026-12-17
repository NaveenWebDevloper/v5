import { getDb } from '../_lib/db.js';
import { hashPassword, hashToken, readJsonBody } from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = readJsonBody(req);
    const token = String(body.token || '').trim();
    const newPassword = String(body.newPassword || '');

    if (!token || newPassword.length < 8) {
      return res.status(400).json({
        ok: false,
        error: 'Valid reset token and a new password (minimum 8 characters) are required.'
      });
    }

    const db = await getDb();
    const admins = db.collection('admins');
    const admin = await admins.findOne({
      resetTokenHash: hashToken(token),
      resetTokenExpiresAt: { $gt: new Date() }
    });

    if (!admin) {
      return res.status(400).json({ ok: false, error: 'Reset link is invalid or has expired.' });
    }

    await admins.updateOne(
      { _id: admin._id },
      {
        $set: {
          passwordHash: hashPassword(newPassword),
          updatedAt: new Date()
        },
        $unset: {
          resetTokenHash: '',
          resetTokenExpiresAt: ''
        }
      }
    );

    return res.status(200).json({ ok: true, message: 'Password updated successfully. You can now log in.' });
  } catch (err) {
    console.error('Reset password error:', err);
    return res.status(500).json({ ok: false, error: 'Unable to reset password.' });
  }
}

