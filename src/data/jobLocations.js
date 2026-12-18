import { USA_OFFICE_ADDRESS } from './companyInfo.js';

export const DEFAULT_JOB_LOCATIONS = [USA_OFFICE_ADDRESS, 'Hyderabad, India'];

export function normalizeJobLocations(value) {
  if (!Array.isArray(value)) return [...DEFAULT_JOB_LOCATIONS];

  const seen = new Set();
  const result = [];
  for (const entry of value) {
    const location = String(entry ?? '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 120);
    if (!location) continue;
    const key = location.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(location);
  }

  return result.length ? result : [...DEFAULT_JOB_LOCATIONS];
}

// Keep a job's existing location selectable while it is being edited, even if
// it was removed from the managed list. This prevents silently losing the
// value when the select renders.
export function withCurrentLocation(locations, current) {
  const base = normalizeJobLocations(locations);
  const value = String(current || '').trim();
  if (value && !base.some((item) => item.toLowerCase() === value.toLowerCase())) {
    return [value, ...base];
  }
  return base;
}
