let _pipePromise = null;

function getModel() {
  if (_pipePromise === null) {
    _pipePromise = (async () => {
      console.log('Loading embedding model...');
      const { pipeline, env } = await import('@huggingface/transformers');
      env.useBrowserCache = false;
      env.allowLocalModels = true;
      const pipe = await pipeline('feature-extraction', 'Xenova/paraphrase-multilingual-MiniLM-L12-v2');
      console.log('Embedding model ready.');
      return pipe;
    })().catch((err) => {
      _pipePromise = null;
      throw err;
    });
  }
  return _pipePromise;
}

async function getEmbedding(text) {
  const model = await getModel();
  const output = await model(text, { pooling: 'mean', normalize: true });
  return Array.from(output.data);
}

async function warmupEmbeddingModel() {
  try {
    await getEmbedding('warmup');
  } catch (err) {
    console.warn('Embedding warmup failed:', err.message);
  }
}

function cosineSimilarity(vecA, vecB) {
  if (!vecA.length || !vecB.length) return 0;
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot   += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

module.exports = { getEmbedding, cosineSimilarity, warmupEmbeddingModel };
