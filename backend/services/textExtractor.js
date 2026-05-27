// Pulls plain text out of an uploaded CV (PDF via pdfjs, DOCX via mammoth).
// pdfjs is ESM-only, so it's loaded with a dynamic import inside extractPdfText.

const mammoth = require('mammoth');

async function extractPdfText(buffer) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const doc = await pdfjs.getDocument({
    data: new Uint8Array(buffer),
    disableWorker: true,
    isEvalSupported: false,
  }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((item) => item.str).join(' '));
    page.cleanup();
  }
  await doc.destroy();
  return pages.join('\n');
}

async function extractText(file) {
  if (file.mimetype === 'application/pdf') {
    return extractPdfText(file.buffer);
  }
  const result = await mammoth.extractRawText({ buffer: file.buffer });
  return result.value;
}

// Filenames arrive latin1-encoded from multipart form data; re-decode as UTF-8
// so non-ASCII names (e.g. Cyrillic) survive.
function decodeFilename(name) {
  if (!name) return '';
  return Buffer.from(name, 'latin1').toString('utf8');
}

module.exports = { extractText, decodeFilename };
