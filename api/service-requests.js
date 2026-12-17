import { ObjectId } from 'mongodb';
import { getDb } from './_lib/db.js';
import { readJsonBody, requireAdmin } from './_lib/auth.js';

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const collection = db.collection('service_requests');

    if (req.method === 'POST') {
      const body = readJsonBody(req);
      const name = String(body.fullName || body.name || '').trim();
      const email = String(body.email || '').trim();
      const phone = String(body.phone || '').trim();
      const service = String(body.service || '').trim();
      const message = String(body.message || '').trim();

      if (!name || !email || !phone || !service || message.length < 10) {
        return res.status(400).json({
          ok: false,
          error: 'Please complete all required fields.'
        });
      }

      const doc = {
        name,
        email,
        phone,
        service,
        message,
        status: 'New',
        notes: '',
        createdAt: new Date()
      };
      const result = await collection.insertOne(doc);
      return res.status(201).json({
        ok: true,
        id: result.insertedId.toString(),
        message: 'Thank you for contacting V5 Tech Innovations. Our team will respond within one business day.'
      });
    }

    const admin = requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'GET') {
      const list = await collection.find({}).sort({ createdAt: -1 }).toArray();
      return res.status(200).json({
        ok: true,
        requests: list.map((item) => ({ ...item, id: item._id.toString() }))
      });
    }

    if (req.method === 'PATCH') {
      const body = readJsonBody(req);
      const id = String(body.id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid request ID is required.' });
      }
      const updates = {};
      if (body.status !== undefined) updates.status = String(body.status).trim();
      if (body.notes !== undefined) updates.notes = String(body.notes);

      await collection.updateOne({ _id: new ObjectId(id) }, { $set: updates });
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const id = String(req.query?.id || readJsonBody(req).id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid request ID is required.' });
      }
      await collection.deleteOne({ _id: new ObjectId(id) });
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('Service requests API error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Server error.' });
  }
}

