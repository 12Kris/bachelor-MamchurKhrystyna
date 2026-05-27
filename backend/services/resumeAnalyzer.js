// Extracts structured profile from resume text.
// Uses Claude API if ANTHROPIC_API_KEY is set in .env, otherwise falls back to regex/keyword matching.

const TECH_SKILLS = [
  // Languages
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby',
  'Swift', 'Kotlin', 'Scala', 'R', 'SQL', 'HTML', 'CSS', 'Bash', 'Shell', 'Dart',
  // Frontend
  'React', 'Vue', 'Angular', 'Next.js', 'Nuxt', 'Svelte', 'Redux', 'Tailwind', 'Bootstrap',
  'SASS', 'LESS', 'Webpack', 'Vite', 'jQuery', 'Material UI', 'Chakra UI',
  // Backend
  'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring', 'Laravel', 'Rails', 'NestJS',
  'GraphQL', 'REST', 'gRPC', 'Microservices',
  // Databases
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'DynamoDB', 'Cassandra', 'SQLite',
  'Firebase', 'Supabase',
  // Cloud / DevOps
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'GitHub Actions',
  'Terraform', 'Ansible', 'Nginx', 'Linux',
  // Data / ML / AI
  'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'Spark', 'Kafka',
  'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'LLM',
  // Tools / Practices
  'Git', 'Jira', 'Agile', 'Scrum', 'Figma', 'Postman', 'Selenium', 'Jest', 'Pytest',
  'Storybook', 'Cypress',
  // Mobile
  'React Native', 'Flutter', 'iOS', 'Android',
];

const JOB_TITLE_PATTERNS = [
  /\b(senior|junior|mid[\s-]level|lead|principal|staff)?\s*(frontend|front[\s-]end|back[\s-]end|backend|full[\s-]?stack|fullstack|mobile|ios|android|devops|cloud|data|ml|machine\s+learning|ai|software|web|platform|site\s+reliability|security|qa|test)\s*(engineer|developer|architect|programmer|analyst|scientist|specialist|consultant)\b/i,
  /\b(project|product|engineering)\s+manager\b/i,
  /\b(UX|UI|UX\/UI|product)\s+designer\b/i,
  /\b(data|business)\s+(analyst|scientist|engineer)\b/i,
  /\b(devops|sre|cloud|network|system|database)\s+(engineer|administrator|architect)\b/i,
];

const SKILL_MATCHERS = TECH_SKILLS.map((skill) => ({
  skill,
  re: new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'),
}));

function extractSkills(text) {
  return SKILL_MATCHERS.filter(({ re }) => re.test(text)).map(({ skill }) => skill);
}

// Heuristic CV-detector used both as a fallback (no Claude key) and as a safety
// net when Claude misclassifies. Scores common CV signals: section headers
// (EN + UK), contact info, year/date patterns, and known tech skills.
const RESUME_SECTION_HEADERS = [
  // English
  'experience', 'work experience', 'employment', 'education', 'skills',
  'summary', 'objective', 'projects', 'certifications', 'languages',
  'contact', 'profile', 'qualifications', 'achievements', 'references',
  // Ukrainian
  'досвід', 'освіта', 'навички', 'контакти', 'проекти', 'сертифікати',
  'мови', 'кваліфікації', 'досягнення',
];

function isLikelyResume(text) {
  if (!text || text.trim().length < 100) return false;
  const lower = text.toLowerCase();

  const matchedHeaders = RESUME_SECTION_HEADERS.filter((h) =>
    new RegExp(`\\b${h}\\b`, 'i').test(lower),
  );

  // Structural minimum: a CV almost always has at least 2 distinct section
  // headers (e.g. Experience + Education, Skills + Contact). Random articles
  // rarely do.
  if (matchedHeaders.length < 2) return false;

  let score = matchedHeaders.length;                                 // 2+
  if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(text)) score += 1;             // email
  if (/(?:\+?\d[\d\s().-]{7,}\d)/.test(text)) score += 1;            // phone
  if (/(19|20)\d{2}\s*[-–—]\s*((19|20)\d{2}|present|now|зараз)/i.test(text)) {
    score += 1;                                                       // year range
  }
  if (extractSkills(text).length >= 2) score += 1;                   // ≥2 tech skills

  // Need at least one supporting signal beyond the section headers.
  return score >= 4;
}

function extractRole(text) {
  for (const pattern of JOB_TITLE_PATTERNS) {
    const match = text.match(pattern);
    if (match) return match[0].trim();
  }
  return null;
}

function buildSearchQueries(role, skills) {
  const queries = new Set();
  if (role) queries.add(role);

  const topSkills = skills.slice(0, 4);
  if (topSkills.length > 0) {
    const base = role ? role.replace(/senior|junior|lead|mid[\s-]level/i, '').trim() : 'developer';
    queries.add(`${topSkills[0]} ${base}`);
    if (topSkills.length >= 2) queries.add(`${topSkills[0]} ${topSkills[1]}`);
  }

  if (queries.size === 0) queries.add('software developer');
  return [...queries].slice(0, 3);
}

async function analyzeWithClaude(text) {
  const Anthropic = require('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 512,
    system: 'You are a resume parser. Return only valid JSON, no markdown, no explanation.',
    messages: [{
      role: 'user',
      content: `Analyze this document and return a JSON object with these exact fields:
{
  "is_resume": true if this document is a CV / resume / curriculum vitae, false otherwise (e.g. random article, recipe, manual, essay),
  "role": "primary job title (e.g. 'Frontend Developer', 'Data Scientist') — empty string if not a resume",
  "skills": ["up to 15 specific technical skills found — empty array if not a resume"],
  "experience_level": "junior|mid|senior|lead — null if not a resume",
  "search_queries": ["3 job search queries that best match this candidate — empty array if not a resume"]
}

Document (first 4000 chars):
${text.slice(0, 4000)}`,
    }],
  });

  return JSON.parse(message.content[0].text);
}

async function analyzeResume(text) {
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      const result = await analyzeWithClaude(text);
      // Trust Claude's classification, but cross-check with the heuristic so a
      // hallucinated `is_resume: true` on clearly non-CV text still gets caught.
      if (result.is_resume === false || !isLikelyResume(text)) {
        return { ...result, is_resume: false };
      }
      return { ...result, is_resume: true };
    } catch (err) {
      console.warn('Claude analysis failed, using regex fallback:', err.message);
    }
  }

  const is_resume = isLikelyResume(text);
  if (!is_resume) {
    return { is_resume: false, role: '', skills: [], experience_level: null, search_queries: [] };
  }
  const skills = extractSkills(text);
  const role = extractRole(text);
  return {
    is_resume: true,
    role: role || 'Software Developer',
    skills,
    experience_level: null,
    search_queries: buildSearchQueries(role, skills),
  };
}

module.exports = { analyzeResume };
