export function slugifyJobKey(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function jobKey(job) {
  return slugifyJobKey(job?.slug || job?.id || job?.title || '');
}

export function jobDetailPath(job) {
  const key = jobKey(job);
  return key ? `/jobs/${encodeURIComponent(key)}` : '/careers';
}

export function jobDetailUrl(job, origin) {
  const key = jobKey(job);
  if (!key) return '';
  const base =
    origin ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://www.v5tech.ai');
  return `${base}/jobs/${encodeURIComponent(key)}`;
}

export function jobApplyLink(job, origin) {
  const key = jobKey(job);
  if (!key) return '';
  const base =
    origin ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://www.v5tech.ai');
  return `${base}/careers?apply=${encodeURIComponent(key)}#apply`;
}

export function jobMatchesKey(job, key) {
  const needle = slugifyJobKey(key);
  if (!needle) return false;
  return (
    slugifyJobKey(job?.slug) === needle ||
    slugifyJobKey(job?.id) === needle ||
    slugifyJobKey(job?.title) === needle
  );
}
