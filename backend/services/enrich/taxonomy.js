// Keyword/pattern classifiers that turn raw vacancy text into structured facets:
// tech skills, seniority, work mode, employment type, category, and languages.

const SKILL_KEYWORDS = [
  'React Native', 'React.js', 'React',
  'Next.js', 'Nuxt.js', 'Node.js', 'Node',
  'Express.js', 'Express', 'Nest.js', 'NestJS',
  'Vue.js', 'Vue', 'Angular', 'Svelte', 'Ember',
  'Spring Boot', 'Spring', 'Django', 'Flask', 'FastAPI', 'Rails', 'Laravel',
  'ASP.NET', '.NET Core', '.NET',
  'jQuery', 'Redux', 'MobX', 'Zustand', 'RxJS',
  'Tailwind', 'Bootstrap', 'Material UI', 'Chakra UI',
  'TypeScript', 'JavaScript', 'Python', 'Java', 'Kotlin', 'Swift', 'Objective-C',
  'C++', 'C#', 'Go', 'Golang', 'Rust', 'Ruby', 'PHP', 'Perl', 'Scala', 'Elixir',
  'Dart', 'R', 'Solidity',
  'HTML5', 'HTML', 'CSS3', 'CSS', 'SCSS', 'Sass', 'LESS', 'WebSocket', 'WebSockets',
  'GraphQL', 'REST', 'gRPC', 'JSON', 'XML', 'OAuth',
  'PostgreSQL', 'Postgres', 'MySQL', 'MariaDB', 'MongoDB', 'Redis', 'Elasticsearch',
  'DynamoDB', 'Cassandra', 'SQLite', 'SQL Server', 'Oracle', 'Firebase', 'Supabase',
  'SQL', 'NoSQL',
  'AWS', 'Amazon Web Services', 'Azure', 'GCP', 'Google Cloud',
  'Docker', 'Kubernetes', 'Helm', 'Terraform', 'Ansible', 'Pulumi',
  'Jenkins', 'GitHub Actions', 'GitLab CI', 'CircleCI', 'TravisCI', 'ArgoCD',
  'Linux', 'Bash', 'Nginx', 'Apache', 'CI/CD',
  'iOS', 'Android', 'Flutter', 'Xamarin', 'SwiftUI', 'Jetpack Compose',
  'TensorFlow', 'PyTorch', 'Keras', 'scikit-learn', 'sklearn', 'Pandas', 'NumPy',
  'Spark', 'Hadoop', 'Airflow', 'dbt', 'Snowflake', 'BigQuery', 'Databricks',
  'OpenAI', 'LangChain', 'Hugging Face', 'LLM', 'NLP', 'Computer Vision',
  'Jest', 'Vitest', 'Mocha', 'Chai', 'Cypress', 'Playwright', 'Selenium',
  'JUnit', 'pytest', 'TestNG', 'Postman', 'Cucumber',
  'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Confluence', 'Trello',
  'Asana', 'Monday', 'Notion', 'Slack',
  'Figma', 'Sketch', 'Adobe XD', 'Photoshop', 'Illustrator', 'InVision',
  'Webflow', 'Framer',
  'SEO', 'SEM', 'Google Ads', 'Google Analytics', 'GA4', 'Facebook Ads',
  'HubSpot', 'Salesforce', 'Mailchimp', 'Klaviyo', 'Zapier', 'Power BI', 'Tableau',
  'Agile', 'Scrum', 'Kanban', 'Waterfall', 'SAFe',
  'Web3', 'Blockchain', 'Ethereum', 'Smart Contracts',
];

function extractSkills(text) {
  if (!text) return [];
  const haystack = text.toLowerCase();
  const found = [];
  const seen = new Set();
  for (const kw of SKILL_KEYWORDS) {
    const needle = kw.toLowerCase();
    const idx = haystack.indexOf(needle);
    if (idx === -1) continue;
    const before = haystack[idx - 1];
    const after = haystack[idx + needle.length];
    const ok =
      (!before || /[^a-z0-9]/.test(before)) &&
      (!after || /[^a-z0-9]/.test(after));
    if (!ok) continue;
    const key = needle.replace(/\W+/g, '');
    if (seen.has(key)) continue;
    seen.add(key);
    found.push(kw);
  }
  return found;
}

const SENIORITY_PATTERNS = [
  { level: 'Intern',    re: /\b(intern(ship)?|trainee|стажер)\b/i },
  { level: 'Junior',    re: /\b(jr\.?|junior|джуніор|джуниор)\b/i },
  { level: 'Lead',      re: /\b(tech\s*lead|team\s*lead|engineering\s*lead|lead)\b/i },
  { level: 'Principal', re: /\b(principal|staff)\b/i },
  { level: 'Senior',    re: /\b(sr\.?|senior|сеньйор|сеньор)\b/i },
  { level: 'Middle',    re: /\b(middle|mid-level|mid|мідл|миддл)\b/i },
];

function extractSeniority(title = '', text = '') {
  const haystack = `${title} ${text}`;
  for (const { level, re } of SENIORITY_PATTERNS) {
    if (re.test(haystack)) return level;
  }
  return null;
}

function extractWorkMode(rawType = '', location = '', text = '') {
  const all = `${rawType} ${location} ${text}`.toLowerCase();
  if (/(гібрид|гибрид|hybrid)/.test(all)) return 'Hybrid';
  if (/(дистанц|удалён|віддален|remote|wfh|work from home)/.test(all)) return 'Remote';
  if (/(офіс|офис|on[- ]?site|office)/.test(all)) return 'On-site';
  return null;
}

function extractEmploymentType(rawType = '', text = '') {
  const all = `${rawType} ${text}`.toLowerCase();
  if (/\b(intern(ship)?|стажер|стажир)\b/.test(all)) return 'Internship';
  if (/\b(contract|контракт|b2b|gig)\b/.test(all)) return 'Contract';
  if (/\b(freelance|фріланс|фриланс)\b/.test(all)) return 'Freelance';
  if (/\b(part[- ]?time|неповн|часткова)\b/.test(all)) return 'Part-time';
  if (/\b(temporary|тимчасов|временн)\b/.test(all)) return 'Temporary';
  return 'Full-time';
}

const CATEGORY_PATTERNS = [
  { name: 'Engineering', re: /\b(developer|engineer|developer|програміст|разработчик|coder|backend|frontend|full[- ]?stack|qa|sre|devops)\b/i },
  { name: 'Design',      re: /\b(designer|design|ux|ui|дизайн)\b/i },
  { name: 'Product',     re: /\b(product\s+manager|po\b|product\s+owner|продакт)\b/i },
  { name: 'Marketing',   re: /\b(marketing|маркет|smm|seo|content)\b/i },
  { name: 'Sales',       re: /\b(sales|sdr|bdr|account\s+executive|продаж)\b/i },
  { name: 'Management',  re: /\b(manager|менеджер|director|head\s+of|cto|cfo|ceo|coo)\b/i },
  { name: 'Data',        re: /\b(data\s+(scientist|engineer|analyst)|analyst|аналітик|аналитик|ml|machine\s+learning)\b/i },
  { name: 'HR',          re: /\b(hr|recruiter|talent|people\s+ops)\b/i },
  { name: 'Finance',     re: /\b(finance|accountant|бухгалтер|фінанс)\b/i },
  { name: 'Customer',    re: /\b(support|customer\s+success|cs\b)\b/i },
];

function extractCategory(title = '') {
  for (const { name, re } of CATEGORY_PATTERNS) {
    if (re.test(title)) return name;
  }
  return null;
}

const LANGUAGES = [
  { name: 'English',   re: /\b(english|англійськ|английск)\b/i },
  { name: 'Ukrainian', re: /\b(ukrainian|українськ)\b/i },
  { name: 'Polish',    re: /\b(polish|польськ|польск)\b/i },
  { name: 'German',    re: /\b(german|deutsch|німецьк|немецк)\b/i },
  { name: 'French',    re: /\b(french|français|французьк|французск)\b/i },
  { name: 'Spanish',   re: /\b(spanish|español|іспанськ|испанск)\b/i },
];
const LEVEL_RE = /\b(A1|A2|B1|B2|C1|C2|Intermediate|Upper[- ]Intermediate|Pre[- ]Intermediate|Advanced|Fluent|Native|Proficient)\b/i;

function extractLanguages(text = '') {
  if (!text) return [];
  const out = [];
  for (const { name, re } of LANGUAGES) {
    const match = re.exec(text);
    if (!match) continue;
    const window = text.slice(match.index, match.index + 80);
    const lv = LEVEL_RE.exec(window);
    out.push({ name, level: lv ? lv[1].replace(/\s+/g, ' ').trim() : null });
  }
  return out;
}

module.exports = {
  extractSkills,
  extractSeniority,
  extractWorkMode,
  extractEmploymentType,
  extractCategory,
  extractLanguages,
};
