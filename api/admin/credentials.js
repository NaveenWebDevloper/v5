import { ObjectId } from 'mongodb';
import { getDb } from '../_lib/db.js';
import {
  hashPassword,
  readJsonBody,
  requireAdmin,
  setSessionCookie,
  signSession,
  verifyPassword
} from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'PATCH') {
    res.setHeader('Allow', 'PATCH');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const session = requireAdmin(req, res);
  if (!session) return;

  try {
    const body = readJsonBody(req);
    const currentPassword = String(body.currentPassword || '');
    const newEmail = String(body.newEmail || '').trim().toLowerCase();
    const newName = String(body.newName || '').trim();
    const newPassword = String(body.newPassword || '');

    if (!currentPassword) {
      return res.status(400).json({ ok: false, error: 'Current password is required to update credentials.' });
    }

    const db = await getDb();
    const admins = db.collection('admins');
    const admin = await admins.findOne({ _id: new ObjectId(session.adminId) });

    if (!admin || !verifyPassword(currentPassword, admin.passwordHash)) {
      return res.status(401).json({ ok: false, error: 'Current password is incorrect.' });
    }

    const updates = { updatedAt: new Date() };
    if (newName) updates.name = newName;
    if (newEmail && newEmail !== admin.email) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
        return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      }
      const existing = await admins.findOne({ email: newEmail, _id: { $ne: admin._id } });
      if (existing) {
        return res.status(409).json({ ok: false, error: 'That email is already in use.' });
      }
      updates.email = newEmail;
    }
    if (newPassword) {
      if (newPassword.length < 8) {
        return res.status(400).json({ ok: false, error: 'New password must be at least 8 characters.' });
      }
      updates.passwordHash = hashPassword(newPassword);
    }

    await admins.updateOne({ _id: admin._id }, { $set: updates });

    const updatedEmail = updates.email || admin.email;
    const updatedName = updates.name || admin.name || 'Admin';
    const token = signSession({
      adminId: admin._id.toString(),
      email: updatedEmail,
      name: updatedName
    });
    setSessionCookie(res, token);

    return res.status(200).json({
      ok: true,
      admin: {
        id: admin._id.toString(),
        email: updatedEmail,
        name: updatedName
      }
    });
  } catch (err) {
    console.error('Update credentials error:', err);
    return res.status(500).json({ ok: false, error: 'Unable to update credentials.' });
  }
}

