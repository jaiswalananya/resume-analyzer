import axios from "axios";

const HF_API_URL = "https://api-inference.huggingface.co/models";
const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;

const MODELS = {
  zeroShot: "facebook/bart-large-mnli",
  embeddings: "sentence-transformers/all-MiniLM-L6-v2",
  questionAnswering: "deepset/roberta-base-squad2"
};

const hfClient = axios.create({
  baseURL: HF_API_URL,
  timeout: 30000,
  headers: HF_API_KEY
    ? {
        Authorization: `Bearer ${HF_API_KEY}`
      }
    : {}
});

export const extractSkillsWithAI = async (text, candidateSkills = []) => {
  if (!HF_API_KEY || !text || candidateSkills.length === 0) {
    return [];
  }

  try {
    const response = await queryHuggingFace(MODELS.zeroShot, {
      inputs: truncate(text, 1800),
      parameters: {
        candidate_labels: candidateSkills,
        multi_label: true
      }
    });

    return (response.labels || [])
      .map((label, index) => ({
        label: normalizeSkill(label),
        score: response.scores?.[index] || 0
      }))
      .filter((item) => item.score >= 0.4)
      .map((item) => item.label);
  } catch (_error) {
    return [];
  }
};

export const calculateSemanticSimilarity = async (resumeText, jobDescription) => {
  if (!resumeText || !jobDescription) {
    return 0;
  }

  if (!HF_API_KEY) {
    return lexicalSimilarity(resumeText, jobDescription);
  }

  try {
    const [resumeEmbedding, jobEmbedding] = await Promise.all([
      queryHuggingFace(MODELS.embeddings, {
        inputs: truncate(resumeText, 1500),
        options: {
          wait_for_model: true
        }
      }),
      queryHuggingFace(MODELS.embeddings, {
        inputs: truncate(jobDescription, 1500),
        options: {
          wait_for_model: true
        }
      })
    ]);

    const similarity = cosineSimilarity(
      flattenEmbedding(resumeEmbedding),
      flattenEmbedding(jobEmbedding)
    );

    return Number((Math.max(0, similarity) * 100).toFixed(2));
  } catch (_error) {
    return lexicalSimilarity(resumeText, jobDescription);
  }
};

export const extractExperienceEvidence = async (resumeText) => {
  if (!HF_API_KEY || !resumeText) {
    return "";
  }

  try {
    const response = await queryHuggingFace(MODELS.questionAnswering, {
      inputs: {
        question: "What measurable achievements or impact statements are mentioned?",
        context: truncate(resumeText, 2000)
      }
    });

    return typeof response?.answer === "string" ? response.answer.trim() : "";
  } catch (_error) {
    return "";
  }
};

const queryHuggingFace = async (model, payload) => {
  const response = await hfClient.post(`/${model}`, payload);
  return response.data;
};

const flattenEmbedding = (embedding) => {
  if (!Array.isArray(embedding)) {
    return [];
  }

  if (Array.isArray(embedding[0])) {
    return embedding[0];
  }

  return embedding;
};

const cosineSimilarity = (vectorA, vectorB) => {
  if (vectorA.length === 0 || vectorB.length === 0 || vectorA.length !== vectorB.length) {
    return 0;
  }

  const dot = vectorA.reduce((sum, value, index) => sum + value * vectorB[index], 0);
  const magnitudeA = Math.sqrt(vectorA.reduce((sum, value) => sum + value ** 2, 0));
  const magnitudeB = Math.sqrt(vectorB.reduce((sum, value) => sum + value ** 2, 0));

  if (!magnitudeA || !magnitudeB) {
    return 0;
  }

  return dot / (magnitudeA * magnitudeB);
};

const lexicalSimilarity = (resumeText, jobDescription) => {
  const resumeWords = new Set(tokenize(resumeText));
  const jobWords = new Set(tokenize(jobDescription));

  if (resumeWords.size === 0 || jobWords.size === 0) {
    return 0;
  }

  const overlap = [...jobWords].filter((word) => resumeWords.has(word)).length;
  return Number(((overlap / jobWords.size) * 100).toFixed(2));
};

const tokenize = (text) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .filter((token) => token.length > 2);

const truncate = (text, limit) => text.slice(0, limit);

const normalizeSkill = (skill) => skill.toLowerCase().trim();
