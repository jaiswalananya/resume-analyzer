import fs from "fs/promises";
import pdfParse from "pdf-parse";
import {
  calculateSemanticSimilarity,
  extractExperienceEvidence,
  extractSkillsWithAI
} from "../services/huggingfaceService.js";
import {
  ATS_SKILL_DATABASE,
  extractSkillsFromText,
  mergeSkills
} from "../utils/skillExtractor.js";
import { cleanText } from "../utils/textCleaner.js";
import {
  buildSuggestions,
  calculateATSScore,
  calculateSkillMatchScore
} from "../utils/atsCalculator.js";

export const analyzeResume = async (req, res, next) => {
  const uploadedFile = req.file;
  const rawJobDescription = req.body?.jobDescription;

  if (!uploadedFile) {
    return res.status(400).json({ message: "Resume PDF is required." });
  }

  if (!rawJobDescription?.trim()) {
    await safeDelete(uploadedFile.path);
    return res.status(400).json({ message: "Job description is required." });
  }

  try {
    const fileBuffer = await fs.readFile(uploadedFile.path);
    const parsedPdf = await pdfParse(fileBuffer);
    const resumeText = cleanText(parsedPdf.text);
    const jobDescription = cleanText(rawJobDescription);

    const localResumeSkills = extractSkillsFromText(resumeText);
    const localJobSkills = extractSkillsFromText(jobDescription);

    const [aiResumeSkills, aiJobSkills, semanticSimilarityScore, experienceEvidence] =
      await Promise.all([
        extractSkillsWithAI(resumeText, ATS_SKILL_DATABASE),
        extractSkillsWithAI(jobDescription, ATS_SKILL_DATABASE),
        calculateSemanticSimilarity(resumeText, jobDescription),
        extractExperienceEvidence(resumeText)
      ]);

    const resumeSkills = mergeSkills(localResumeSkills, aiResumeSkills);
    const requiredSkills = mergeSkills(localJobSkills, aiJobSkills);
    const matchedSkills = requiredSkills.filter((skill) => resumeSkills.includes(skill));
    const missingSkills = requiredSkills.filter((skill) => !resumeSkills.includes(skill));

    const skillMatchScore = calculateSkillMatchScore(matchedSkills, requiredSkills);
    const atsScore = calculateATSScore(skillMatchScore, semanticSimilarityScore);
    const suggestions = buildSuggestions({
      atsScore,
      resumeText,
      jobDescription,
      matchedSkills,
      missingSkills,
      experienceEvidence
    });

    res.json({
      atsScore,
      skillMatchScore,
      semanticSimilarityScore,
      matchedSkills,
      missingSkills,
      resumeSkills,
      suggestions
    });
  } catch (error) {
    next(error);
  } finally {
    await safeDelete(uploadedFile.path);
  }
};

const safeDelete = async (filePath) => {
  if (!filePath) {
    return;
  }

  try {
    await fs.unlink(filePath);
  } catch (_error) {
    // Ignore cleanup failures for temporary uploads.
  }
};
