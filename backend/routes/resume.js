const express = require('express');
const multer = require('multer');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { getEmbedding } = require('../services/embeddingService');
const { analyzeResume } = require('../services/resumeAnalyzer');
const { recommendForRole } = require('../services/skillGapAnalyzer');
const { extractText, decodeFilename } = require('../services/textExtractor');
const { matchJobs, getEmbeddingText } = require('../services/resumeMatcher');

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    cb(null, allowed.includes(file.mimetype) ? true : new Error('Only PDF and DOCX files are allowed'));
  },
});

// Reads the uploaded file, validates it's a CV, and persists the parsed profile
// + embedding on the user. Returns the resume summary the caller can render.
async function saveResumeForUser(userId, file) {
  const resumeText = await extractText(file);
  if (!resumeText.trim()) {
    return { error: { status: 422, message: 'Could not extract text from the file' } };
  }

  const profile = await analyzeResume(resumeText);
  if (profile.is_resume === false) {
    return { error: { status: 422, message: 'Looks like it is not a CV, please try again' } };
  }

  const resumeEmbedding = await getEmbedding(getEmbeddingText(resumeText, profile.skills));
  const uploadedAt = new Date();
  const originalName = decodeFilename(file.originalname);

  await User.findByIdAndUpdate(userId, {
    resumeText,
    resumeEmbedding,
    resumeOriginalName: originalName,
    resumeSkills: profile.skills,
    resumeRole: profile.role,
    resumeUploadedAt: uploadedAt,
    resumeFile: file.buffer,
    resumeFileMimeType: file.mimetype,
  });

  return {
    profile,
    resumeEmbedding,
    resume: { originalName, uploadedAt, skills: profile.skills, role: profile.role },
  };
}

router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      'resumeOriginalName resumeUploadedAt resumeSkills resumeRole resumeText',
    );
    if (!user || !user.resumeOriginalName) return res.json(null);
    res.json({
      originalName: user.resumeOriginalName,
      uploadedAt: user.resumeUploadedAt || null,
      skills: user.resumeSkills || [],
      role: user.resumeRole || null,
    });
  } catch {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.get('/download', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      'resumeFile resumeFileMimeType resumeOriginalName',
    );
    if (!user || !user.resumeFile) {
      return res.status(404).json({ message: 'No CV file found.' });
    }
    res.set('Content-Type', user.resumeFileMimeType || 'application/octet-stream');
    res.set('Content-Disposition', `attachment; filename="${user.resumeOriginalName}"`);
    res.send(user.resumeFile);
  } catch {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.delete('/', auth, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.userId, {
      resumeText: '',
      resumeEmbedding: [],
      resumeOriginalName: '',
      resumeSkills: [],
      resumeRole: '',
      resumeUploadedAt: null,
      resumeFile: null,
      resumeFileMimeType: '',
    });
    res.json({ message: 'Resume deleted' });
  } catch {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.post('/save', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const result = await saveResumeForUser(req.userId, req.file);
    if (result.error) return res.status(result.error.status).json({ message: result.error.message });

    res.json(result.resume);
  } catch (error) {
    if (error.message === 'Only PDF and DOCX files are allowed') {
      return res.status(400).json({ message: error.message });
    }
    console.error('Resume save error:', error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const result = await saveResumeForUser(req.userId, req.file);
    if (result.error) return res.status(result.error.status).json({ message: result.error.message });

    const { profile, resumeEmbedding, resume } = result;
    const matches = await matchJobs(resumeEmbedding, profile.search_queries, profile.skills);
    const skillGaps = recommendForRole(profile.role, profile.skills);

    res.json({
      matches,
      skillGaps,
      profile: { role: profile.role, skills: profile.skills },
      resume,
    });
  } catch (error) {
    if (error.message === 'Only PDF and DOCX files are allowed') {
      return res.status(400).json({ message: error.message });
    }
    console.error('Resume upload error:', error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.post('/match', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      'resumeEmbedding resumeText resumeSkills resumeRole',
    );
    if (!user || !user.resumeEmbedding.length) {
      return res.status(400).json({ message: 'No saved resume found. Please upload a CV first.' });
    }

    const profile = await analyzeResume(user.resumeText);
    const skills = user.resumeSkills?.length ? user.resumeSkills : profile.skills;
    const role = profile.role || user.resumeRole;

    const matches = await matchJobs(user.resumeEmbedding, profile.search_queries, skills);
    const skillGaps = recommendForRole(role, skills);

    if (profile.role && profile.role !== user.resumeRole) {
      User.findByIdAndUpdate(req.userId, { resumeRole: profile.role }).catch(() => {});
    }

    res.json({ matches, skillGaps, profile: { role, skills } });
  } catch (error) {
    console.error('Resume match error:', error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;
