// The Careers page's built-in roles are the canonical list of jobs that were
// previously hard-coded on the website. Reuse it so the offline fallback and
// the database seed can never drift apart. The static `id` becomes a stable
// shareable `slug` (used in LinkedIn/apply links); MongoDB assigns its own _id.

import { OPEN_ROLES } from '../../src/data/careersData.js';

export const DEFAULT_JOBS = OPEN_ROLES.map(({ id, slug, ...job }) => ({
  ...job,
  slug: String(slug || id || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, ''),
  skills: Array.isArray(job.skills) ? [...job.skills] : [],
  isActive: true
}));
