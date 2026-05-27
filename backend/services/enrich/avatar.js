// Deterministic placeholder avatar for a company: initials + a gradient picked
// by hashing the name, so the same company always renders identically.

const AVATAR_GRADIENTS = [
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
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function buildCompanyAvatar(company = '') {
  const name = (company || 'Unknown').trim();
  const parts = name.split(/\s+/).filter(Boolean).slice(0, 2);
  const initials = parts.map((p) => p[0]).join('').toUpperCase() || '?';
  const gradient = AVATAR_GRADIENTS[hashString(name) % AVATAR_GRADIENTS.length];
  return { initials, gradient };
}

module.exports = { buildCompanyAvatar };
