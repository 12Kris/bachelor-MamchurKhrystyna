// Snippet/HTML cleaning: strip tags, decode entities, drop redundant prefixes,
// and build short previews. Used by vacancyEnricher and the scraping fallback.

const HTML_ENTITIES = {
  '&nbsp;': ' ',
  '&amp;':  '&',
  '&lt;':   '<',
  '&gt;':   '>',
  '&quot;': '"',
  '&#39;':  "'",
  '&apos;': "'",
  '&laquo;': '«',
  '&raquo;': '»',
  '&mdash;': '—',
  '&ndash;': '–',
  '&hellip;': '…',
};

function decodeEntities(s) {
  let out = s;
  for (const [k, v] of Object.entries(HTML_ENTITIES)) {
    out = out.split(k).join(v);
  }
  return out.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

// Tone modifiers / variation-selector / ZWJ are split out of the main class so the
// regex isn't flagged as a misleading character class (mirrors frontend jobUtils).
const EMOJI_PATTERN = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]|[\u{1F3FB}-\u{1F3FF}]|\u{FE0F}|\u{200D}/gu;

function stripHtml(s) {
  return s
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    .replace(/<[^>]+>/g, '');
}

const MONTHS_SOURCE =
  'січня|лютого|березня|квітня|травня|червня|липня|серпня|вересня|жовтня|листопада|грудня|' +
  'января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря|' +
  'january|february|march|april|may|june|july|august|september|october|november|december';
const MONTHS_RE      = new RegExp(`^\\s*\\d{1,2}\\s+(${MONTHS_SOURCE})\\s+\\d{4}`, 'i');
const MONTHS_HEAD_RE = new RegExp(`^\\s*\\d{1,2}\\s+(${MONTHS_SOURCE})\\s+\\d{4}\\s*[\\s\\-–—:.,]*`, 'i');

function dropRedundantPrefix(text, { title, location }) {
  let lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean);

  if (lines[0] && MONTHS_RE.test(lines[0])) lines.shift();

  if (lines[0] && title) {
    const norm = (s) => s.toLowerCase().replace(/[^a-zа-яёі0-9]+/gi, '').trim();
    if (norm(lines[0]) && norm(title).includes(norm(lines[0]).slice(0, 20))) {
      lines.shift();
    }
  }

  if (lines[0] && location && lines[0].toLowerCase().trim() === location.toLowerCase().trim()) {
    lines.shift();
  }

  if (lines[0]) {
    let head = lines[0];
    head = head.replace(MONTHS_HEAD_RE, '');
    if (title) {
      const escaped = title.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      head = head.replace(new RegExp(`^${escaped}\\s*[\\s\\-–—:.,]*`, 'i'), '');
    }
    if (location) {
      const escapedLoc = location.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      head = head.replace(new RegExp(`^${escapedLoc}\\s*[\\s\\-–—:.,]*`, 'i'), '');
    }
    head = head.replace(
      /^(?:(?:віддалено|дистанційно|remote|on[\s-]?site|hybrid|за\s+кордоном|за\s+кордом|abroad)[,\s.–—-]+)+/i,
      '',
    );
    lines[0] = head.trim();
    if (!lines[0]) lines.shift();
  }

  return lines.join('\n');
}

function cleanSnippet(snippet, { title, company, location } = {}) {
  if (!snippet) return '';
  let out = stripHtml(snippet);
  out = decodeEntities(out);
  out = out.replace(EMOJI_PATTERN, '');
  out = out.replace(/[\t\r]+/g, ' ');
  out = out.replace(/[  ]+/g, ' ');
  out = out.replace(/\n{2,}/g, '\n').trim();
  out = dropRedundantPrefix(out, { title, location, company });
  out = out.replace(/\.{3,}\s*$/, '…');
  return out.trim();
}

function makePreview(cleaned, maxLen = 220) {
  if (!cleaned) return '';
  const flat = cleaned.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
  if (flat.length <= maxLen) return flat;
  const cut = flat.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim() + '…';
}

module.exports = { cleanSnippet, makePreview };
