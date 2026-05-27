// Turns a raw Jooble job into the enriched shape the API serves. The heavy
// lifting lives in ./enrich/* modules; this file just composes them.

const { cleanSnippet, makePreview } = require('./enrich/text');
const { parseSalary } = require('./enrich/salary');
const { parseSections } = require('./enrich/sections');
const { buildCompanyAvatar } = require('./enrich/avatar');
const {
  extractSkills,
  extractSeniority,
  extractWorkMode,
  extractEmploymentType,
  extractCategory,
  extractLanguages,
} = require('./enrich/taxonomy');

function enrichJob(raw) {
  const title = (raw.title || '').trim();
  const company = (raw.company || 'Unknown').trim();
  const location = (raw.location || '').trim();

  const cleaned = cleanSnippet(raw.snippet, { title, company, location });
  const preview = makePreview(cleaned, 240);

  const skills = extractSkills(`${title} ${cleaned}`);
  const seniority = extractSeniority(title, cleaned);
  const workMode = extractWorkMode(raw.type, location, cleaned);
  const employmentType = extractEmploymentType(raw.type, cleaned);
  const category = extractCategory(title);
  const languages = extractLanguages(cleaned);
  const salary = parseSalary(raw.salary);
  const sections = parseSections(cleaned);

  return {
    id: String(raw.id),
    title,
    company,
    companyAvatar: buildCompanyAvatar(company),
    location,
    workMode,
    employmentType,
    seniority,
    category,
    skills,
    languages,
    salary,
    salaryDisplay: salary?.display || null,
    description: cleaned,
    preview,
    sections,
    postedAt: raw.updated || null,
    source: raw.source || '',
    url: raw.link || raw.url || null,
    type: workMode || employmentType,
  };
}

module.exports = {
  enrichJob,
  cleanSnippet,
  makePreview,
  extractSkills,
  parseSalary,
  extractSeniority,
  extractWorkMode,
  extractEmploymentType,
  extractCategory,
  extractLanguages,
  parseSections,
  buildCompanyAvatar,
};
