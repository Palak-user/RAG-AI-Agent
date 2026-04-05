const { Pinecone } = require('@pinecone-database/pinecone');
const { CohereClient } = require('cohere-ai');

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY
});

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY
});

const cohortChatGptIndex = pinecone.index(
  process.env.PINECONE_INDEX_NAME
);

// async function generateEmbedding(text, inputType) {
//   if (!text) return null;

//   const response = await cohere.embed({
//     texts: Array.isArray(text) ? text : [text],
//     model: 'embed-english-v3.0',
//     inputType: inputType || 'search_document'
//   });

//   const raw = response.embeddings[0];
//   const vector = Object.values(raw);

//   return vector;
// }
async function generateEmbedding(text, inputType) {
  if (!text) return null;

  const response = await cohere.embed({
    texts: Array.isArray(text) ? text : [text],
    model: 'embed-english-v3.0',
    inputType: inputType || 'search_document'
  });

  const raw = response.embeddings[0];
  const rawValues = Object.values(raw);

  // ✅ Build plain array using for loop (fixes Pinecone SDK issue)
  const vector = [];
  for (let i = 0; i < rawValues.length; i++) {
    vector.push(rawValues[i]);
  }

  return vector;
}







async function createMemory({ text, metadata, messageId }) {
  if (!text || !messageId) return;

  const vector = await generateEmbedding(
    text,
    'search_document'
  );

  if (!vector || vector.length === 0) return;

  await cohortChatGptIndex.upsert([{
    id: String(messageId),
    values: vector,
    metadata: metadata || {}
  }]);
}

async function queryMemory({ queryText, limit, metadata }) {
  if (!queryText) return [];

  const queryVector = await generateEmbedding(
    queryText,
    'search_query'
  );

  if (!queryVector) return [];

  const data = await cohortChatGptIndex.query({
    vector: queryVector,
    topK: limit || 5,
    includeMetadata: true
  });

  return data.matches || [];
}

module.exports = { createMemory, queryMemory };