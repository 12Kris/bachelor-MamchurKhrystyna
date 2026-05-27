const express = require('express');
const User = require('../models/User');
const Job = require('../models/Job');
const auth = require('../middleware/auth');
const { buildCompanyAvatar } = require('../services/vacancyEnricher');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('savedJobs');
    if (!user) return res.status(401).json({ message: 'Session invalid — please sign in again' });
    res.json({ savedJobs: user.savedJobs });
  } catch (error) {
    console.error('Get saved jobs error:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.get('/full', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('savedJobs');
    if (!user) return res.status(401).json({ message: 'Session invalid — please sign in again' });

    const jobs = await Job.find({ jobId: { $in: user.savedJobs } }).lean();
    const byId = new Map(jobs.map((j) => [j.jobId, j]));

    const ordered = user.savedJobs
      .map((id) => byId.get(id))
      .filter(Boolean)
      .map((j) => {
        const salary = (j.salaryMin || j.salaryMax)
          ? { display: j.salary || null, min: j.salaryMin ?? null, max: j.salaryMax ?? null, currency: j.salaryCurrency || null }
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
          postedAt:       j.postedAt || j.updated || null,
          source:         j.source || '',
          url:            j.url,
          type:           j.workMode || j.type || 'Full-time',
        };
      });

    res.json(ordered);
  } catch (error) {
    console.error('Get full saved jobs error:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { jobId, job } = req.body;
    if (!jobId) return res.status(400).json({ message: 'jobId is required' });

    const id = String(jobId);

    if (job) {
      await Job.updateOne(
        { jobId: id },
        {
          $set: {
            title:          job.title,
            company:        job.company,
            type:           job.type || job.workMode || 'Full-time',
            location:       job.location,
            salary:         job.salaryDisplay || job.salary?.display || job.salary || '',
            description:    job.description,
            url:            job.url,
            source:         job.source,
            updated:        job.postedAt || job.updated,
            workMode:       job.workMode,
            employmentType: job.employmentType,
            seniority:      job.seniority,
            category:       job.category,
            skills:         job.skills || [],
            languages:      job.languages || [],
            salaryMin:      job.salary?.min ?? null,
            salaryMax:      job.salary?.max ?? null,
            salaryCurrency: job.salary?.currency ?? null,
            preview:        job.preview,
            postedAt:       job.postedAt,
          },
          $setOnInsert: { embedding: [] },
        },
        { upsert: true },
      );
    }

    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json({ message: 'Session invalid — please sign in again' });

    if (!user.savedJobs.includes(id)) {
      user.savedJobs.push(id);
      await user.save();
    }

    res.json({ savedJobs: user.savedJobs });
  } catch (error) {
    console.error('Save job error:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.delete('/:jobId', auth, async (req, res) => {
  try {
    const id = String(req.params.jobId);
    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json({ message: 'Session invalid — please sign in again' });

    user.savedJobs = user.savedJobs.filter((x) => x !== id);
    await user.save();

    res.json({ savedJobs: user.savedJobs });
  } catch (error) {
    console.error('Remove saved job error:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;
