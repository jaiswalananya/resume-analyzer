export const ATS_SKILL_DATABASE = [
  "javascript",
  "typescript",
  "react",
  "node.js",
  "express",
  "mongodb",
  "sql",
  "python",
  "aws",
  "docker",
  "firebase",
  "java",
  "c++",
  "html",
  "css",
  "tailwind css",
  "next.js",
  "redux",
  "postgresql",
  "mysql",
  "git",
  "github",
  "rest api",
  "graphql",
  "kubernetes",
  "linux",
  "ci/cd",
  "jest",
  "vite"
];

const SKILL_PATTERNS = [
  { skill: "node.js", pattern: /\bnode(?:\.js)?\b/i },
  { skill: "next.js", pattern: /\bnext(?:\.js)?\b/i },
  { skill: "react", pattern: /\breact(?:js)?\b/i },
  { skill: "express", pattern: /\bexpress(?:\.js)?\b/i },
  { skill: "mongodb", pattern: /\bmongo(?:db)?\b/i },
  { skill: "postgresql", pattern: /\bpostgres(?:ql)?\b/i },
  { skill: "mysql", pattern: /\bmysql\b/i },
  { skill: "sql", pattern: /\bsql\b/i },
  { skill: "javascript", pattern: /\bjavascript\b|\bjs\b/i },
  { skill: "typescript", pattern: /\btypescript\b|\bts\b/i },
  { skill: "python", pattern: /\bpython\b/i },
  { skill: "java", pattern: /\bjava\b/i },
  { skill: "c++", pattern: /\bc\+\+\b/i },
  { skill: "aws", pattern: /\baws\b|\bamazon web services\b/i },
  { skill: "docker", pattern: /\bdocker\b/i },
  { skill: "firebase", pattern: /\bfirebase\b/i },
  { skill: "html", pattern: /\bhtml5?\b/i },
  { skill: "css", pattern: /\bcss3?\b/i },
  { skill: "tailwind css", pattern: /\btailwind\b/i },
  { skill: "redux", pattern: /\bredux\b/i },
  { skill: "git", pattern: /\bgit\b/i },
  { skill: "github", pattern: /\bgithub\b/i },
  { skill: "rest api", pattern: /\brest(?:ful)? api\b/i },
  { skill: "graphql", pattern: /\bgraphql\b/i },
  { skill: "kubernetes", pattern: /\bkubernetes\b|\bk8s\b/i },
  { skill: "linux", pattern: /\blinux\b/i },
  { skill: "ci/cd", pattern: /\bci\/cd\b|\bcontinuous integration\b/i },
  { skill: "jest", pattern: /\bjest\b/i },
  { skill: "vite", pattern: /\bvite\b/i }
];

export const extractSkillsFromText = (text) => {
  if (!text) {
    return [];
  }

  const detectedSkills = SKILL_PATTERNS.filter(({ pattern }) => pattern.test(text)).map(
    ({ skill }) => skill
  );

  const directMatches = ATS_SKILL_DATABASE.filter((skill) =>
    text.toLowerCase().includes(skill.toLowerCase())
  );

  return mergeSkills(detectedSkills, directMatches);
};

export const mergeSkills = (...skillGroups) => {
  const merged = new Set();

  skillGroups.flat().forEach((skill) => {
    if (typeof skill === "string" && skill.trim()) {
      merged.add(skill.toLowerCase().trim());
    }
  });

  return [...merged].sort();
};
