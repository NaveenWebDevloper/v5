import { ObjectId } from 'mongodb';
import { getDb } from './_lib/db.js';
import { DEFAULT_JOBS } from './_lib/defaultJobs.js';
import { getAdminFromRequest, readJsonBody, requireAdmin } from './_lib/auth.js';

const SEED_MARKER_KEY = 'jobs_seeded_v1';

async function ensureSeeded(db, jobs) {
  const settings = db.collection('settings');
  const marker = await settings.findOne({ key: SEED_MARKER_KEY });
  if (marker) return;

  const count = await jobs.countDocuments();
  if (count === 0) {
    const now = new Date();
    await jobs.insertMany(
      DEFAULT_JOBS.map((job) => ({
        ...job,
        skills: [...job.skills],
        createdAt: now,
        updatedAt: now
      }))
    );
  }

  // The marker is written even when jobs already exist so a later deliberate
  // "delete all" never resurrects the defaults.
  await settings.updateOne(
    { key: SEED_MARKER_KEY },
    { $set: { key: SEED_MARKER_KEY, value: true, createdAt: new Date() } },
    { upsert: true }
  );
}

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const jobs = db.collection('jobs');
    await ensureSeeded(db, jobs);

    if (req.method === 'GET') {
      const includeAll = req.query?.all === '1' && Boolean(getAdminFromRequest(req));
      const filter = includeAll ? {} : { isActive: { $ne: false } };
      const list = await jobs.find(filter).sort({ createdAt: -1 }).toArray();
      return res.status(200).json({
        ok: true,
        jobs: list.map((j) => ({ ...j, id: j._id.toString() }))
      });
    }

    const admin = requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'POST') {
      const body = readJsonBody(req);
      const title = String(body.title || '').trim();
      const department = String(body.department || '').trim();
      const location = String(body.location || '').trim();
      const type = String(body.type || 'Full-Time').trim();
      const summary = String(body.summary || '').trim();
      const skills = Array.isArray(body.skills)
        ? body.skills.map((s) => String(s).trim()).filter(Boolean)
        : String(body.skills || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);

      if (!title || !department || !location || !summary) {
        return res.status(400).json({
          ok: false,
          error: 'Title, department, location, and summary are required.'
        });
      }

      const doc = {
        title,
        department,
        location,
        type,
        summary,
        skills,
        isActive: body.isActive !== false,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      const result = await jobs.insertOne(doc);
      return res.status(201).json({
        ok: true,
        job: { ...doc, _id: result.insertedId, id: result.insertedId.toString() }
      });
    }

    if (req.method === 'PATCH') {
      const body = readJsonBody(req);
      const id = String(body.id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid job ID is required.' });
      }

      const updates = { updatedAt: new Date() };
      if (body.title !== undefined) updates.title = String(body.title).trim();
      if (body.department !== undefined) updates.department = String(body.department).trim();
      if (body.location !== undefined) updates.location = String(body.location).trim();
      if (body.type !== undefined) updates.type = String(body.type).trim();
      if (body.summary !== undefined) updates.summary = String(body.summary).trim();
      if (body.isActive !== undefined) updates.isActive = Boolean(body.isActive);
      if (body.skills !== undefined) {
        updates.skills = Array.isArray(body.skills)
          ? body.skills.map((s) => String(s).trim()).filter(Boolean)
          : String(body.skills || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean);
      }

      await jobs.updateOne({ _id: new ObjectId(id) }, { $set: updates });
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const id = String(req.query?.id || readJsonBody(req).id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid job ID is required.' });
      }
      await jobs.deleteOne({ _id: new ObjectId(id) });
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('Jobs API error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Server error.' });
  }
}

