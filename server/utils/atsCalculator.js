export const calculateSkillMatchScore = (matchedSkills, requiredSkills) => {
  if (!requiredSkills.length) {
    return 0;
  }

  return Number(((matchedSkills.length / requiredSkills.length) * 100).toFixed(2));
};

export const calculateATSScore = (skillMatchScore, semanticSimilarityScore) =>
  Number((0.6 * skillMatchScore + 0.4 * semanticSimilarityScore).toFixed(2));

export const buildSuggestions = ({
  atsScore,
  resumeText,
  jobDescription,
  matchedSkills,
  missingSkills,
  experienceEvidence
}) => {
  const suggestions = [];
  const resumeLower = resumeText.toLowerCase();
  const jobKeywords = extractKeywords(jobDescription);

  if (missingSkills.length > 0) {
    suggestions.push(`Add or strengthen these skills if you have them: ${missingSkills.join(", ")}.`);
  }

  if (!/\b\d+[%+$]?\b/.test(resumeText) && !experienceEvidence) {
    suggestions.push("Include measurable achievements with numbers, revenue, percentages, or time savings.");
  }

  const keywordHits = jobKeywords.filter((keyword) => resumeLower.includes(keyword)).length;
  const keywordCoverage = jobKeywords.length ? keywordHits / jobKeywords.length : 1;

  if (keywordCoverage < 0.35) {
    suggestions.push("Improve keyword density by mirroring important job-description terms in your resume bullets.");
  }

  if (!/\bproject(s)?\b|\bbuilt\b|\bdeveloped\b|\bimplemented\b/i.test(resumeText)) {
    suggestions.push("Add project descriptions that explain the stack, scope, and business impact.");
  }

  if (matchedSkills.length < 3) {
    suggestions.push("Highlight more directly relevant technical skills near the top of the resume.");
  }

  if (atsScore < 70) {
    suggestions.push("Tailor the summary section to the target role so the resume reads as role-specific.");
  }

  return suggestions.slice(0, 5);
};

const extractKeywords = (jobDescription) =>
  [...new Set(jobDescription.toLowerCase().match(/\b[a-z][a-z+#./-]{3,}\b/g) || [])].slice(0, 20);
