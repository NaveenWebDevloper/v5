import { getDb } from './_lib/db.js';
import { readJsonBody, requireAdmin } from './_lib/auth.js';
import { DEFAULT_JOB_LOCATIONS } from '../src/data/jobLocations.js';

const LOCATIONS_KEY = 'job_locations';
const MAX_LOCATIONS = 30;

function cleanText(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 120);
}

function sanitizeLocations(value) {
  if (!Array.isArray(value)) return [...DEFAULT_JOB_LOCATIONS];

  const seen = new Set();
  const result = [];
  for (const entry of value) {
    const location = cleanText(entry);
    if (!location) continue;
    const key = location.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(location);
    if (result.length >= MAX_LOCATIONS) break;
  }

  return result.length ? result : [...DEFAULT_JOB_LOCATIONS];
}

// Optional map of old -> new location values. When an admin renames a
// location, existing jobs are moved to the new value so they stay visible.
function sanitizeRenames(value) {
  const result = {};
  if (!value || typeof value !== 'object' || Array.isArray(value)) return result;

  for (const [from, to] of Object.entries(value)) {
    const oldValue = cleanText(from);
    const newValue = cleanText(to);
    if (oldValue && newValue && oldValue !== newValue) {
      result[oldValue] = newValue;
    }
  }
  return result;
}

export default async function handler(req, res) {
  try {
    const db = await getDb();

    if (req.method === 'GET') {
      const settings = db.collection('settings');
      const doc = await settings.findOne(
        { key: LOCATIONS_KEY },
        { projection: { locations: 1 } }
      );
      return res.status(200).json({
        ok: true,
        locations: sanitizeLocations(doc?.locations)
      });
    }

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).json({ ok: false, error: 'Method not allowed' });
    }

    const admin = requireAdmin(req, res);
    if (!admin) return;

    const body = readJsonBody(req);
    const locations = sanitizeLocations(body.locations);
    const renames = sanitizeRenames(body.renames);
    const now = new Date();
    const jobs = db.collection('jobs');

    for (const [from, to] of Object.entries(renames)) {
      // eslint-disable-next-line no-await-in-loop
      await jobs.updateMany(
        { location: from },
        { $set: { location: to, updatedAt: now } }
      );
    }

    await db.collection('settings').updateOne(
      { key: LOCATIONS_KEY },
      { $set: { key: LOCATIONS_KEY, locations, updatedAt: now } },
      { upsert: true }
    );

    return res.status(200).json({ ok: true, locations });
  } catch (err) {
    console.error('Job locations API error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Server error.' });
  }
}
