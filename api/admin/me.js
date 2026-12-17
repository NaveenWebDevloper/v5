import { ObjectId } from 'mongodb';
import { getDb } from '../_lib/db.js';
import { requireAdmin } from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const session = requireAdmin(req, res);
  if (!session) return;

  try {
    const db = await getDb();
    const admin = await db
      .collection('admins')
      .findOne({ _id: new ObjectId(session.adminId) }, { projection: { passwordHash: 0, resetTokenHash: 0 } });

    if (!admin) {
      return res.status(401).json({ ok: false, error: 'Admin account not found.' });
    }

    return res.status(200).json({
      ok: true,
      admin: {
        id: admin._id.toString(),
        email: admin.email,
        name: admin.name || 'Admin'
      }
    });
  } catch (err) {
    console.error('Admin me error:', err);
    return res.status(500).json({ ok: false, error: 'Failed to load profile.' });
  }
}

