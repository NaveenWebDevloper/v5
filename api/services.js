import { ObjectId } from 'mongodb';
import { getDb } from './_lib/db.js';
import { DEFAULT_SERVICES } from './_lib/defaultServices.js';
import { getAdminFromRequest, readJsonBody, requireAdmin } from './_lib/auth.js';

const SEED_MARKER_KEY = 'services_seeded_v1';

function slugify(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function toStringArray(value) {
  if (Array.isArray(value)) {
    return value.map((v) => String(v || '').trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value.split(',').map((v) => v.trim()).filter(Boolean);
  }
  return [];
}

function toFeatures(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((feature) => {
      if (feature && typeof feature === 'object') {
        return {
          title: String(feature.title || '').trim(),
          description: String(feature.description || '').trim()
        };
      }
      return { title: String(feature || '').trim(), description: '' };
    })
    .filter((feature) => feature.title);
}

async function ensureSeeded(db, collection) {
  const settings = db.collection('settings');
  const marker = await settings.findOne({ key: SEED_MARKER_KEY });
  if (marker) return;

  const count = await collection.countDocuments();
  if (count === 0) {
    const now = new Date();
    await collection.insertMany(
      DEFAULT_SERVICES.map((service) => ({
        ...service,
        tags: [...service.tags],
        features: service.features.map((feature) => ({ ...feature })),
        createdAt: now,
        updatedAt: now
      }))
    );
  }

  await settings.updateOne(
    { key: SEED_MARKER_KEY },
    { $set: { key: SEED_MARKER_KEY, value: true, createdAt: new Date() } },
    { upsert: true }
  );
}

function serialize(doc) {
  const { _id, ...rest } = doc;
  return { ...rest, id: _id.toString() };
}

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const collection = db.collection('services');
    await ensureSeeded(db, collection);

    if (req.method === 'GET') {
      const includeAll = req.query?.all === '1' && Boolean(getAdminFromRequest(req));
      const filter = includeAll ? {} : { isActive: { $ne: false } };
      const list = await collection.find(filter).sort({ displayOrder: 1, name: 1 }).toArray();
      return res.status(200).json({ ok: true, services: list.map(serialize) });
    }

    const admin = requireAdmin(req, res);
    if (!admin) return;
    const body = readJsonBody(req);

    if (req.method === 'POST') {
      const name = String(body.name || '').trim();
      const slug = slugify(body.slug || name);
      if (!name || !slug) {
        return res.status(400).json({ ok: false, error: 'A service name and valid slug are required.' });
      }
      if (await collection.findOne({ slug })) {
        return res.status(409).json({ ok: false, error: 'A service with that slug already exists.' });
      }

      const count = await collection.countDocuments();
      const doc = {
        name,
        slug,
        cardTitle: String(body.cardTitle || '').trim(),
        shortDescription: String(body.shortDescription || '').trim(),
        heroTitlePrefix: String(body.heroTitlePrefix || 'Discover').trim() || 'Discover',
        heroAccent: String(body.heroAccent || '').trim(),
        heroLead: String(body.heroLead || '').trim(),
        icon: String(body.icon || 'sparkles').trim() || 'sparkles',
        tags: toStringArray(body.tags),
        features: toFeatures(body.features),
        detailLink: String(body.detailLink || '').trim(),
        displayOrder: Number.isFinite(Number(body.displayOrder))
          ? Number(body.displayOrder)
          : count + 1,
        featured: Boolean(body.featured),
        isActive: body.isActive !== false,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      const result = await collection.insertOne(doc);
      return res
        .status(201)
        .json({ ok: true, service: serialize({ ...doc, _id: result.insertedId }) });
    }

    if (req.method === 'PATCH') {
      const id = String(body.id || req.query?.id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid service ID is required.' });
      }
      const objectId = new ObjectId(id);
      const existing = await collection.findOne({ _id: objectId });
      if (!existing) {
        return res.status(404).json({ ok: false, error: 'Service not found.' });
      }

      const updates = { updatedAt: new Date() };

      if (body.name !== undefined) {
        const name = String(body.name || '').trim();
        if (!name) return res.status(400).json({ ok: false, error: 'Service name is required.' });
        updates.name = name;
      }

      const slugCandidate =
        body.slug !== undefined ? slugify(body.slug) : body.name !== undefined ? existing.slug : null;
      if (slugCandidate !== null) {
        if (!slugCandidate) {
          return res.status(400).json({ ok: false, error: 'A valid slug is required.' });
        }
        const conflict = await collection.findOne({ slug: slugCandidate, _id: { $ne: objectId } });
        if (conflict) {
          return res.status(409).json({ ok: false, error: 'A service with that slug already exists.' });
        }
        updates.slug = slugCandidate;
      }

      [
        'cardTitle',
        'shortDescription',
        'heroTitlePrefix',
        'heroAccent',
        'heroLead',
        'icon',
        'detailLink'
      ].forEach((field) => {
        if (body[field] !== undefined) updates[field] = String(body[field] || '').trim();
      });
      if (!updates.heroTitlePrefix) updates.heroTitlePrefix = 'Discover';
      if (!updates.icon) updates.icon = 'sparkles';

      if (body.tags !== undefined) updates.tags = toStringArray(body.tags);
      if (body.features !== undefined) updates.features = toFeatures(body.features);
      if (body.displayOrder !== undefined) {
        updates.displayOrder = Number.isFinite(Number(body.displayOrder))
          ? Number(body.displayOrder)
          : existing.displayOrder || 0;
      }
      if (body.featured !== undefined) updates.featured = Boolean(body.featured);
      if (body.isActive !== undefined) updates.isActive = Boolean(body.isActive);

      await collection.updateOne({ _id: objectId }, { $set: updates });
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const id = String(req.query?.id || body.id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid service ID is required.' });
      }
      await collection.deleteOne({ _id: new ObjectId(id) });
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('Services API error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Server error.' });
  }
}
