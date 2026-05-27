const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const { enrichJob } = require('../services/vacancyEnricher');
const {
  searchJooble,
  cacheJobs,
  getCachedJob,
  fetchFullDescriptionFromDOU,
  fetchFullDescriptionFromUrl,
  toWire,
  fromMongo,
} = require('../services/vacancyFetcher');

router.get('/', async (req, res) => {
  try {
    const body = {
      keywords: req.query.keywords || 'developer',
      location: req.query.location || '',
      ResultOnPage: 50,
    };
    if (req.query.searchMode) body.searchMode = Number(req.query.searchMode);
    if (req.query.salary) body.salary = Number(req.query.salary);
    if (req.query.page) body.page = Number(req.query.page);
    if (req.query.datecreatedfrom) body.datecreatedfrom = req.query.datecreatedfrom;

    const rawJobs = await searchJooble(body);
    const enriched = rawJobs.map(enrichJob);
    cacheJobs(enriched);

    res.json(enriched.map(toWire));
  } catch (error) {
    console.error('Fetch vacancies error:', error.message);
    res.status(500).json({ message: 'Failed to fetch vacancies' });
  }
});

async function resolveJob(id) {
  const cached = getCachedJob(id);
  if (cached) return cached;
  try {
    const stored = await Job.findOne({ jobId: id });
    if (stored) return fromMongo(stored.toObject());
  } catch (err) {
    console.error('Job DB lookup error:', err.message);
  }
  return null;
}

router.get('/:id/full', async (req, res) => {
  const job = await resolveJob(req.params.id);
  if (!job) return res.status(404).json({ message: 'Vacancy not found.' });

  if (job.source && job.source.toLowerCase().includes('dou')) {
    try {
      const desc = await fetchFullDescriptionFromDOU(job);
      if (desc) return res.json({ description: desc });
    } catch (err) {
      console.error('DOU RSS fetch error:', err.message);
    }
  }

  try {
    const desc = await fetchFullDescriptionFromUrl(job);
    if (desc) return res.json({ description: desc });
  } catch (err) {
    console.error('Generic full-description error:', err.message);
  }

  res.json({ description: job.description || '' });
});

router.get('/:id', async (req, res) => {
  const cached = getCachedJob(req.params.id);
  if (cached) return res.json(toWire(cached));

  try {
    const stored = await Job.findOne({ jobId: req.params.id });
    if (stored) return res.json(fromMongo(stored.toObject()));
  } catch (err) {
    console.error('Job DB lookup error:', err.message);
  }

  res.status(404).json({ message: 'Vacancy not found.' });
});

module.exports = router;
