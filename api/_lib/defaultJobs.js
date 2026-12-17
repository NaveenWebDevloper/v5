// The Careers page's built-in roles are the canonical list of jobs that were
// previously hard-coded on the website. Reuse it so the offline fallback and
// the database seed can never drift apart. The numeric/string `id` is dropped
// because MongoDB assigns its own when seeding the `jobs` collection.

import { OPEN_ROLES } from '../../src/data/careersData.js';

export const DEFAULT_JOBS = OPEN_ROLES.map(({ id, ...job }) => ({
  ...job,
  skills: Array.isArray(job.skills) ? [...job.skills] : [],
  isActive: true
}));
