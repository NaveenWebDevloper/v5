import { ObjectId } from 'mongodb';
import { getDb } from './_lib/db.js';
import { DEFAULT_JOBS } from './_lib/defaultJobs.js';
import { getAdminFromRequest, readJsonBody, requireAdmin } from './_lib/auth.js';
import { LEGACY_USA_JOB_LOCATION, USA_OFFICE_ADDRESS } from '../src/data/companyInfo.js';

const SEED_MARKER_KEY = 'jobs_seeded_v1';
const SLUG_BACKFILL_KEY = 'jobs_slug_backfill_v1';
const DESCRIPTION_MIGRATION_KEY = 'jobs_description_split_v3';
const LOCATION_MIGRATION_KEY = 'jobs_location_full_address_v1';
const LOCATIONS_SETTINGS_KEY = 'job_locations';

function slugify(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}

const DEFAULT_JOB_BY_KEY = new Map();
for (const job of DEFAULT_JOBS) {
  for (const key of [job.slug, job.title]) {
    const normalized = slugify(key);
    if (normalized) DEFAULT_JOB_BY_KEY.set(normalized, job);
  }
}

async function uniqueJobSlug(jobs, base, excludeId = null) {
  const safeBase = slugify(base) || 'role';
  let candidate = safeBase;
  let n = 2;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const filter = { slug: candidate };
    if (excludeId && ObjectId.isValid(excludeId)) filter._id = { $ne: new ObjectId(excludeId) };
    // eslint-disable-next-line no-await-in-loop
    const exists = await jobs.findOne(filter, { projection: { _id: 1 } });
    if (!exists) return candidate;
    candidate = `${safeBase}-${n++}`;
  }
}

async function backfillMissingSlugs(db, jobs) {
  const settings = db.collection('settings');
  const marker = await settings.findOne({ key: SLUG_BACKFILL_KEY });
  if (marker) return;

  const missing = await jobs
    .find({ $or: [{ slug: { $exists: false } }, { slug: '' }, { slug: null }] }, { projection: { _id: 1, title: 1 } })
    .toArray();
  for (const job of missing) {
    // eslint-disable-next-line no-await-in-loop
    const slug = await uniqueJobSlug(jobs, job.title || 'role', job._id.toString());
    // eslint-disable-next-line no-await-in-loop
    await jobs.updateOne({ _id: job._id }, { $set: { slug } });
  }

  await settings.updateOne(
    { key: SLUG_BACKFILL_KEY },
    { $set: { key: SLUG_BACKFILL_KEY, value: true, createdAt: new Date() } },
    { upsert: true }
  );
}

async function migrateDescriptions(db, jobs) {
  const settings = db.collection('settings');
  const marker = await settings.findOne({ key: DESCRIPTION_MIGRATION_KEY });
  if (marker) return;

  // One-time split of the legacy `summary` field into card and detail text.
  // The six built-in roles also receive the richer descriptions from the
  // canonical seed data. Custom jobs keep their existing values or summary.
  const allJobs = await jobs.find({}).toArray();
  for (const job of allJobs) {
    const legacySummary = String(job.summary || '').trim();
    let shortDescription = String(job.shortDescription || '').trim();
    let longDescription = String(job.longDescription || '').trim();
    const matchedDefault =
      DEFAULT_JOB_BY_KEY.get(slugify(job.slug)) || DEFAULT_JOB_BY_KEY.get(slugify(job.title));

    if (matchedDefault && (!longDescription || longDescription === legacySummary || longDescription === shortDescription)) {
      shortDescription = String(matchedDefault.shortDescription || '').trim() || shortDescription;
      longDescription = String(matchedDefault.longDescription || '').trim() || longDescription;
    }

    shortDescription = shortDescription || legacySummary;
    longDescription = longDescription || shortDescription;
    const update = { $set: { shortDescription, longDescription } };
    if (Object.prototype.hasOwnProperty.call(job, 'department')) {
      update.$unset = { department: '' };
    }
    // eslint-disable-next-line no-await-in-loop
    await jobs.updateOne({ _id: job._id }, update);
  }

  await settings.updateOne(
    { key: DESCRIPTION_MIGRATION_KEY },
    { $set: { key: DESCRIPTION_MIGRATION_KEY, value: true, createdAt: new Date() } },
    { upsert: true }
  );
}

// Upgrade the short USA location used by older job records and by any saved
// location options to the full office address. Runs once per database.
async function migrateFullAddressLocations(db, jobs) {
  const settings = db.collection('settings');
  const marker = await settings.findOne({ key: LOCATION_MIGRATION_KEY });
  if (marker) return;

  await jobs.updateMany(
    { location: LEGACY_USA_JOB_LOCATION },
    { $set: { location: USA_OFFICE_ADDRESS, updatedAt: new Date() } }
  );

  const locationSettings = await settings.findOne({ key: LOCATIONS_SETTINGS_KEY });
  if (locationSettings && Array.isArray(locationSettings.locations)) {
    const locations = locationSettings.locations.map((loc) =>
      String(loc).trim() === LEGACY_USA_JOB_LOCATION ? USA_OFFICE_ADDRESS : loc
    );
    await settings.updateOne({ key: LOCATIONS_SETTINGS_KEY }, { $set: { locations } });
  }

  await settings.updateOne(
    { key: LOCATION_MIGRATION_KEY },
    { $set: { key: LOCATION_MIGRATION_KEY, value: true, createdAt: new Date() } },
    { upsert: true }
  );
}

async function ensureSeeded(db, jobs) {
  const settings = db.collection('settings');
  const marker = await settings.findOne({ key: SEED_MARKER_KEY });
  if (marker) {
    await backfillMissingSlugs(db, jobs);
    return;
  }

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

  await backfillMissingSlugs(db, jobs);
}

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const jobs = db.collection('jobs');
    await ensureSeeded(db, jobs);
    await migrateDescriptions(db, jobs);
    await migrateFullAddressLocations(db, jobs);

    if (req.method === 'GET') {
      const includeAll = req.query?.all === '1' && Boolean(getAdminFromRequest(req));
      const filter = includeAll ? {} : { isActive: { $ne: false } };
      const list = await jobs.find(filter).sort({ createdAt: -1 }).toArray();
      return res.status(200).json({
        ok: true,
        jobs: list.map((j) => {
          const normalized = { ...j, id: j._id.toString() };
          delete normalized.department;
          normalized.shortDescription = String(
            normalized.shortDescription || normalized.summary || ''
          );
          normalized.longDescription = String(
            normalized.longDescription || normalized.shortDescription || ''
          );
          return normalized;
        })
      });
    }

    const admin = requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'POST') {
      const body = readJsonBody(req);
      const title = String(body.title || '').trim();
      const location = String(body.location || '').trim();
      const type = String(body.type || 'Full-Time').trim();
      const shortDescription = String(body.shortDescription ?? body.summary ?? '').trim();
      const longDescription = String(body.longDescription || '').trim() || shortDescription;
      const skills = Array.isArray(body.skills)
        ? body.skills.map((s) => String(s).trim()).filter(Boolean)
        : String(body.skills || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);

      if (!title || !location || !shortDescription) {
        return res.status(400).json({
          ok: false,
          error: 'Title, location, and short description are required.'
        });
      }

      const slug = await uniqueJobSlug(jobs, body.slug || title);

      const doc = {
        title,
        slug,
        location,
        type,
        shortDescription,
        longDescription,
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
      const existing = await jobs.findOne({ _id: new ObjectId(id) }, { projection: { slug: 1, title: 1 } });
      if (!existing) {
        return res.status(404).json({ ok: false, error: 'Job not found.' });
      }

      const updates = { updatedAt: new Date() };
      if (body.title !== undefined) updates.title = String(body.title).trim();
      if (body.location !== undefined) updates.location = String(body.location).trim();
      if (body.type !== undefined) updates.type = String(body.type).trim();
      if (body.shortDescription !== undefined) {
        updates.shortDescription = String(body.shortDescription).trim();
      }
      if (body.longDescription !== undefined) {
        updates.longDescription = String(body.longDescription).trim();
      }
      // Legacy clients may still send `summary`; keep it as a fallback but
      // derive the new card/detail fields from it when they are absent.
      if (body.summary !== undefined) {
        const summary = String(body.summary).trim();
        updates.summary = summary;
        if (updates.shortDescription === undefined) updates.shortDescription = summary;
        if (updates.longDescription === undefined) updates.longDescription = summary;
      }
      if (body.isActive !== undefined) updates.isActive = Boolean(body.isActive);
      if (body.skills !== undefined) {
        updates.skills = Array.isArray(body.skills)
          ? body.skills.map((s) => String(s).trim()).filter(Boolean)
          : String(body.skills || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean);
      }

      if (body.slug !== undefined || (body.title !== undefined && !String(existing.slug || '').trim())) {
        // If slug is explicitly provided, use it. If title changed but the job
        // never had a slug (legacy row), generate one so old links become stable.
        const base = body.slug !== undefined ? body.slug : (updates.title || existing.title || 'role');
        updates.slug = await uniqueJobSlug(jobs, base, id);
      }

      await jobs.updateOne(
        { _id: new ObjectId(id) },
        { $set: updates, $unset: { department: '' } }
      );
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

