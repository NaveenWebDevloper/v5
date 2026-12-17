import { getDb } from '../_lib/db.js';
import {
  hashPassword,
  readJsonBody,
  setSessionCookie,
  signSession,
  verifyPassword
} from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !password) {
      return res.status(400).json({ ok: false, error: 'Email and password are required.' });
    }

    const db = await getDb();
    const admins = db.collection('admins');

    // Auto-seed initial admin on first login if collection is empty
    const count = await admins.countDocuments();
    if (count === 0) {
      const seedEmail = String(process.env.ADMIN_DEFAULT_EMAIL || 'hr@v5tech.ai').trim().toLowerCase();
      const seedPass = String(process.env.ADMIN_DEFAULT_PASSWORD || '');
      if (!seedPass) {
        return res.status(500).json({
          ok: false,
          error: 'No admin account exists. Set ADMIN_DEFAULT_EMAIL and ADMIN_DEFAULT_PASSWORD in environment variables.'
        });
      }
      await admins.insertOne({
        email: seedEmail,
        name: 'V5 Tech Admin',
        passwordHash: hashPassword(seedPass),
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    const admin = await admins.findOne({ email });
    if (!admin || !verifyPassword(password, admin.passwordHash)) {
      return res.status(401).json({ ok: false, error: 'Invalid email or password.' });
    }

    const token = signSession({
      adminId: admin._id.toString(),
      email: admin.email,
      name: admin.name || 'Admin'
    });
    setSessionCookie(res, token);

    return res.status(200).json({
      ok: true,
      admin: {
        id: admin._id.toString(),
        email: admin.email,
        name: admin.name || 'Admin'
      }
    });
  } catch (err) {
    console.error('Admin login error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Login failed.' });
  }
}

