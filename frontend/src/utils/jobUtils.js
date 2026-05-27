export function getTypeBadge(type) {
  if (type === 'Remote') return 'bg-emerald-50 text-emerald-600 border-emerald-200';
  if (type === 'Hybrid') return 'bg-amber-50 text-amber-600 border-amber-200';
  if (type === 'On-site') return 'bg-sky-50 text-sky-600 border-sky-200';
  if (type === 'Part-time') return 'bg-violet-50 text-violet-600 border-violet-200';
  if (type === 'Internship') return 'bg-pink-50 text-pink-600 border-pink-200';
  if (type === 'Contract') return 'bg-indigo-50 text-indigo-600 border-indigo-200';
  return 'bg-slate-50 text-slate-600 border-slate-200';
}

export function getSeniorityBadge(level) {
  switch (level) {
    case 'Intern':    return 'bg-pink-50 text-pink-600 border-pink-200';
    case 'Junior':    return 'bg-emerald-50 text-emerald-600 border-emerald-200';
    case 'Middle':    return 'bg-sky-50 text-sky-600 border-sky-200';
    case 'Senior':    return 'bg-violet-50 text-violet-600 border-violet-200';
    case 'Lead':      return 'bg-rose-50 text-rose-600 border-rose-200';
    case 'Principal': return 'bg-amber-50 text-amber-700 border-amber-200';
    default:          return 'bg-slate-50 text-slate-600 border-slate-200';
  }
}

export function getMatchBadge(score) {
  if (typeof score !== 'number') return null;
  const pct = Math.round(score * 100);
  const cls =
    pct >= 60 ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
    : pct >= 40 ? 'bg-rose-50 text-rose-500 border-rose-200'
    : 'bg-slate-50 text-slate-500 border-slate-200';
  return { pct, cls, label: `${pct}% match` };
}

export function hasValue(str) {
  if (!str) return false;
  const s = String(str).toLowerCase();
  return s !== 'not specified' && s !== 'unknown';
}

const NON_LOCATION_VALUES = new Set([
  'віддалено',
  'remote',
  'дистанційно',
  'за кордоном',
  'за кордом',
  'abroad',
]);
export function isMeaningfulLocation(str) {
  if (!hasValue(str)) return false;
  return !NON_LOCATION_VALUES.has(String(str).toLowerCase().trim());
}

export function formatPostedDate(iso) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return `Posted ${date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })}`;
}

export function formatSalary(salary) {
  if (!salary) return null;
  if (typeof salary === 'string') return hasValue(salary) ? salary : null;
  return hasValue(salary.display) ? salary.display : null;
}

const PREFIX_TOKENS_RE =
  /^(?:(?:віддалено|дистанційно|remote|on[\s-]?site|hybrid|за\s+кордоном|за\s+кордом|abroad)[,\s.–—-]+)+/i;

const EMOJI_PATTERN = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]|[\u{1F3FB}-\u{1F3FF}]|\u{FE0F}|\u{200D}/gu;

export function stripEmoji(text) {
  return String(text || '').replace(EMOJI_PATTERN, '').replace(/\s{2,}/g, ' ').trim();
}

export function cleanDescription(text) {
  if (!text) return '';
  return String(text)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6])>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(EMOJI_PATTERN, '')
    .replace(/\s+/g, ' ')
    .replace(PREFIX_TOKENS_RE, '')
    .trim();
}

const DEFAULT_GRADIENTS = [
  'from-rose-400 to-orange-400',
  'from-violet-400 to-fuchsia-400',
  'from-sky-400 to-cyan-400',
  'from-emerald-400 to-teal-400',
  'from-amber-400 to-yellow-400',
  'from-indigo-400 to-blue-400',
  'from-pink-400 to-rose-400',
  'from-lime-400 to-emerald-400',
];

function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function getCompanyAvatar(company, fallback) {
  if (fallback?.initials && fallback?.gradient) return fallback;
  const name = (company || 'Unknown').trim();
  const parts = name.split(/\s+/).filter(Boolean).slice(0, 2);
  const initials = parts.map((p) => p[0]).join('').toUpperCase() || '?';
  const gradient = DEFAULT_GRADIENTS[hashString(name) % DEFAULT_GRADIENTS.length];
  return { initials, gradient };
}
