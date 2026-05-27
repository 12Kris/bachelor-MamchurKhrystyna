// Ranks live job listings against a resume embedding. Fetches candidates from
// Jooble, embeds the ones we haven't seen (bounded concurrency), upserts them in
// one bulk write, and returns the top matches by cosine similarity.

const Job = require('../models/Job');
const { getEmbedding, cosineSimilarity } = require('./embeddingService');
const { enrichJob } = require('./vacancyEnricher');
const { searchJooble } = require('./vacancyFetcher');

function getEmbeddingText(resumeText, skills = []) {
  const skillsLine = skills.length > 0 ? `Skills: ${skills.join(', ')}. ` : '';
  const excerpt = resumeText.slice(0, 1500);
  return (skillsLine + excerpt).slice(0, 2000);
}

async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await fn(items[i], i);
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, worker);
  await Promise.all(workers);
  return results;
}

async function fetchAllJobs(searchQueries) {
  const seenIds = new Set();
  const allJobs = [];

  for (const query of searchQueries.slice(0, 3)) {
    try {
      const jobs = await searchJooble({ keywords: query, location: '', ResultOnPage: 50 });
      for (const job of jobs) {
        const id = String(job.id);
        if (!seenIds.has(id)) {
          seenIds.add(id);
          allJobs.push(job);
        }
      }
    } catch (err) {
      console.warn(`Jooble query "${query}" failed:`, err.message);
    }
  }

  return allJobs;
}

function buildMatchReason(resumeSkills, jobTitle, jobDescription) {
  if (!resumeSkills || resumeSkills.length === 0) return null;
  const haystack = `${jobTitle} ${jobDescription}`.toLowerCase();
  const matched = resumeSkills.filter((s) => haystack.includes(s.toLowerCase()));
  if (matched.length === 0) return null;
  return `Matches: ${matched.slice(0, 5).join(', ')}`;
}

function buildJobDoc(jobId, enriched, embedding, existing) {
  return {
    jobId,
    title:          enriched.title,
    company:        enriched.company,
    type:           enriched.workMode || enriched.employmentType || 'Full-time',
    location:       enriched.location || 'Unknown',
    salary:         enriched.salary?.display || 'Not specified',
    description:    enriched.description || existing?.description || '',
    url:            enriched.url,
    source:         enriched.source || existing?.source,
    updated:        enriched.postedAt,
    workMode:       enriched.workMode,
    employmentType: enriched.employmentType,
    seniority:      enriched.seniority,
    category:       enriched.category,
    skills:         enriched.skills,
    languages:      enriched.languages,
    salaryMin:      enriched.salary?.min ?? null,
    salaryMax:      enriched.salary?.max ?? null,
    salaryCurrency: enriched.salary?.currency ?? null,
    preview:        enriched.preview,
    postedAt:       enriched.postedAt || existing?.postedAt,
    embedding,
  };
}

async function matchJobs(resumeEmbedding, searchQueries, resumeSkills = []) {
  const rawJobs = await fetchAllJobs(searchQueries);

  // Enrich first, then drop jobs we'd discard at the end anyway (no parseable
  // salary) — no point embedding or storing them.
  const candidates = rawJobs
    .map((job) => ({ jobId: String(job.id), enriched: enrichJob(job) }))
    .filter(({ enriched }) => {
      const display = enriched.salary?.display;
      return display && display !== 'Not specified';
    });

  if (candidates.length === 0) return [];

  const ids = candidates.map((c) => c.jobId);
  const storedList = await Job.find({ jobId: { $in: ids } });
  const storedById = new Map(storedList.map((j) => [j.jobId, j]));

  const needsEmbedding = candidates.filter(({ jobId }) => {
    const existing = storedById.get(jobId);
    return !existing || !existing.embedding || existing.embedding.length === 0;
  });

  const newEmbeddings = new Map();
  await mapWithConcurrency(needsEmbedding, 4, async ({ jobId, enriched }) => {
    const jobText = `${enriched.title} ${enriched.company || ''} ${enriched.description || ''}`;
    try {
      newEmbeddings.set(jobId, await getEmbedding(jobText.slice(0, 1500)));
    } catch (err) {
      console.warn(`Embedding failed for ${jobId}:`, err.message);
    }
  });

  const operations = candidates.map(({ jobId, enriched }) => {
    const existing = storedById.get(jobId);
    const embedding = newEmbeddings.get(jobId) ?? existing?.embedding ?? [];
    return {
      updateOne: {
        filter: { jobId },
        update: { $set: buildJobDoc(jobId, enriched, embedding, existing) },
        upsert: true,
      },
    };
  });

  if (operations.length > 0) {
    try {
      await Job.bulkWrite(operations, { ordered: false });
    } catch (err) {
      console.warn('Job bulkWrite partial failure:', err.message);
    }
  }

  const jobsWithScores = [];
  for (const { jobId, enriched } of candidates) {
    const embedding = newEmbeddings.get(jobId) ?? storedById.get(jobId)?.embedding;
    if (!embedding || embedding.length === 0) continue;
    const score = cosineSimilarity(resumeEmbedding, embedding);
    if (score < 0.2) continue;
    jobsWithScores.push({
      ...enriched,
      score: parseFloat(score.toFixed(3)),
      matchReason: buildMatchReason(resumeSkills, enriched.title, enriched.description),
    });
  }

  return jobsWithScores.sort((a, b) => b.score - a.score).slice(0, 20);
}

module.exports = { matchJobs, getEmbeddingText };
