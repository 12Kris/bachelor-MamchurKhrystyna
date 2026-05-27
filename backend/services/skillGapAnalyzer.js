const fs = require('fs');
const path = require('path');
const { getSkillResource } = require('../data/skillResources');

const ROLE_SKILLS_PATH = path.join(__dirname, '..', 'data', 'roleSkills.json');
const ROLE_CORE_SKILLS = JSON.parse(fs.readFileSync(ROLE_SKILLS_PATH, 'utf8'));
const FALLBACK_ROLE = 'Software Engineer';

function normalize(s) {
  return String(s || '').trim().toLowerCase();
}

function pickRoleSkills(role) {
  if (role && ROLE_CORE_SKILLS[role]) return ROLE_CORE_SKILLS[role];
  const lower = normalize(role);
  for (const key of Object.keys(ROLE_CORE_SKILLS)) {
    if (normalize(key) === lower) return ROLE_CORE_SKILLS[key];
  }
  for (const key of Object.keys(ROLE_CORE_SKILLS)) {
    if (lower && normalize(key).includes(lower)) return ROLE_CORE_SKILLS[key];
  }
  return ROLE_CORE_SKILLS[FALLBACK_ROLE] || [];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function recommendForRole(role, resumeSkills, topN = 3) {
  const core = pickRoleSkills(role);
  const have = new Set((resumeSkills || []).map(normalize));
  const missing = core.filter((s) => !have.has(normalize(s)));

  return shuffle(missing).slice(0, topN).map((skill) => {
    const resource = getSkillResource(skill);
    return {
      skill,
      role: role || FALLBACK_ROLE,
      description: resource.description,
      resources: resource.resources,
    };
  });
}

module.exports = {
  recommendForRole,
};
