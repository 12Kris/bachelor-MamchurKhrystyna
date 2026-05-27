// Splits a cleaned description into labelled sections (responsibilities,
// requirements, benefits, …) by recognising common EN/UK/RU headings.

const HEADING_GROUPS = [
  { key: 'responsibilities', re: /^(responsibilities|обов['’]?язки|обязанности|tasks|what you'?ll do|задачи)\b/i },
  { key: 'requirements',     re: /^(requirements|вимоги|требования|qualifications|what we expect|skills?\s+required)\b/i },
  { key: 'niceToHave',       re: /^(nice to have|буде плюсом|will be a plus|preferred|плюсом)\b/i },
  { key: 'benefits',         re: /^(benefits|we offer|ми пропонуємо|що ми пропонуємо|что мы предлагаем)\b/i },
  { key: 'about',            re: /^(about (the |us)?company|about us|про компанію|о компании|о нас)\b/i },
];

function classifyHeading(line) {
  const trimmed = line.replace(/[:：]\s*$/, '').trim();
  if (trimmed.length > 60) return null;
  for (const g of HEADING_GROUPS) if (g.re.test(trimmed)) return g.key;
  return null;
}

function parseSections(text) {
  if (!text) return null;
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const groups = { summary: [], responsibilities: [], requirements: [], niceToHave: [], benefits: [], about: [] };
  let current = 'summary';
  let foundHeading = false;
  for (const line of lines) {
    const heading = classifyHeading(line);
    if (heading) { current = heading; foundHeading = true; continue; }
    const isBullet = /^([•\-—*]|\d+[.)])\s+/.test(line);
    const itemText = isBullet ? line.replace(/^([•\-—*]|\d+[.)])\s+/, '').trim() : line;
    groups[current].push({ bullet: isBullet, text: itemText });
  }
  if (!foundHeading) return null;
  return groups;
}

module.exports = { parseSections };
