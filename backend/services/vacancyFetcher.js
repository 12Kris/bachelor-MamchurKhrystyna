// Talks to external job sources (Jooble search + DOU RSS / generic page scrape)
// and maps stored/enriched jobs to the API wire shape. Holds a small in-memory
// cache of recently-seen jobs, keyed by id, shared across searches.

const cheerio = require('cheerio');
const { cleanSnippet, buildCompanyAvatar } = require('./vacancyEnricher');

const JOOBLE_URL = `https://ua.jooble.org/api/${process.env.JOBBLE_API_KEY}`;

const MAX_CACHE = 500;
const jobCache = new Map(); // id -> enriched job, most-recently-added last

function cacheJobs(jobs) {
  for (const job of jobs) {
    const id = String(job.id);
    if (jobCache.has(id)) jobCache.delete(id);
    jobCache.set(id, job);
  }
  while (jobCache.size > MAX_CACHE) {
    jobCache.delete(jobCache.keys().next().value);
  }
}

function getCachedJob(id) {
  return jobCache.get(String(id)) || null;
}

async function searchJooble(params) {
  const response = await fetch(JOOBLE_URL, {
    method: 'POST',
    headers: { 'Content-type': 'application/json' },
    body: JSON.stringify(params),
  });
  if (!response.ok) throw new Error(`Jooble responded with status ${response.status}`);
  const data = await response.json();
  return data.jobs ?? [];
}

async function fetchFullDescriptionFromDOU(job) {
  const rssUrl = `https://jobs.dou.ua/vacancies/feeds/?search=${encodeURIComponent(job.company)}`;
  const rssRes = await fetch(rssUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MyCareerPath/1.0)' },
  });
  const xml = await rssRes.text();
  const $ = cheerio.load(xml, { xmlMode: true });

  let fullDesc = null;
  $('item').each((_, el) => {
    const rssTitle = $(el).find('title').text();
    const titlePart = rssTitle.split(' в ')[0].trim().toLowerCase();
    if (titlePart === job.title.toLowerCase() || rssTitle.toLowerCase().includes(job.title.toLowerCase())) {
      const html = $(el).find('description').text();
      fullDesc = cleanSnippet(html, { title: job.title, company: job.company, location: job.location });
      return false;
    }
  });

  return fullDesc;
}

const SCRAPE_SELECTORS = [
  '[class*="job-description" i]',
  '[id*="job-description" i]',
  '[class*="vacancy-description" i]',
  '[class*="vacancy__description" i]',
  '[class*="b-typo" i]',
  '[class*="description" i]',
  '[id*="description" i]',
  'article',
  'main',
];

async function fetchFullDescriptionFromUrl(job) {
  if (!job?.url) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const res = await fetch(job.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9,uk;q=0.8,ru;q=0.7',
        Accept: 'text/html,application/xhtml+xml',
      },
      redirect: 'follow',
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const html = await res.text();
    const $ = cheerio.load(html);

    let raw = '';
    for (const sel of SCRAPE_SELECTORS) {
      const $el = $(sel).first();
      if (!$el.length) continue;
      const text = $el.text();
      if (text && text.replace(/\s+/g, ' ').trim().length > 200) {
        raw = $el.html() || text;
        break;
      }
    }

    if (!raw) {
      const meta = $('meta[property="og:description"]').attr('content')
        || $('meta[name="description"]').attr('content')
        || '';
      if (meta && meta.length > 160) raw = meta;
    }

    if (!raw) {
      console.warn(`[full-fetch] no usable selector for ${job.url}`);
      return null;
    }

    const cleaned = cleanSnippet(raw, {
      title: job.title,
      company: job.company,
      location: job.location,
    });
    if (!cleaned) return null;
    if (cleaned.length <= (job.description?.length || 0) + 40) {
      console.warn(`[full-fetch] scraped text not longer than snippet for ${job.url}`);
      return null;
    }
    return cleaned;
  } catch (err) {
    console.error('Generic full-fetch error:', err.message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function toWire(enriched) {
  return {
    ...enriched,
    salary: enriched.salary?.display || '',
    updated: enriched.postedAt,
  };
}

function fromMongo(j) {
  if (!j) return null;
  const salary = j.salaryMin || j.salaryMax
    ? {
        display:  j.salary || null,
        min:      j.salaryMin ?? null,
        max:      j.salaryMax ?? null,
        currency: j.salaryCurrency || null,
      }
    : (j.salary ? { display: j.salary, min: null, max: null, currency: null } : null);

  return {
    id:             j.jobId,
    title:          j.title,
    company:        j.company,
    companyAvatar:  buildCompanyAvatar(j.company),
    location:       j.location || '',
    workMode:       j.workMode || null,
    employmentType: j.employmentType || j.type || 'Full-time',
    seniority:      j.seniority || null,
    category:       j.category || null,
    skills:         j.skills || [],
    languages:      j.languages || [],
    salary,
    salaryDisplay:  salary?.display || null,
    description:    j.description || '',
    preview:        j.preview || j.description || '',
    sections:       null,
    postedAt:       j.postedAt || j.updated || null,
    source:         j.source || '',
    url:            j.url,
    type:           j.workMode || j.type || 'Full-time',
    updated:        j.postedAt || j.updated || null,
  };
}

module.exports = {
  searchJooble,
  cacheJobs,
  getCachedJob,
  fetchFullDescriptionFromDOU,
  fetchFullDescriptionFromUrl,
  toWire,
  fromMongo,
};
