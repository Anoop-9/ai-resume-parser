export const calculateScore = (data, text) => {
  const textLower = text.toLowerCase();
  const wordCount = text.split(/\s+/).length;

  // 1. Resume Sections (max 25)
  const sectionKeywords = {
    experience: ["experience", "work history", "employment", "professional experience", "work experience"],
    education: ["education", "academic", "qualification", "university", "degree", "bachelor", "master", "b.tech", "b.e."],
    projects: ["project", "projects", "personal project", "academic project"],
    summary: ["summary", "objective", "about me", "profile", "professional summary"],
    certifications: ["certification", "certifications", "certified", "certificate", "licenses"],
    achievements: ["achievement", "achievements", "awards", "honors", "accomplishment"],
  };

  let sectionsFoundCount = 0;
  for (const [key, keywords] of Object.entries(sectionKeywords)) {
    if (keywords.some(kw => textLower.includes(kw))) {
      sectionsFoundCount++;
    }
  }
  const sectionsScore = Math.min(sectionsFoundCount * 5, 25);

  // 2. Impact & Action Verbs (max 20)
  const actionVerbs = [
    "developed", "implemented", "designed", "built", "created", "managed",
    "led", "architected", "optimized", "reduced", "increased", "improved",
    "deployed", "automated", "analyzed", "delivered", "established"
  ];
  const actionCount = actionVerbs.reduce((acc, verb) => acc + (textLower.includes(verb) ? 1 : 0), 0);
  
  // Quantified achievements regex
  const quantifiedRegex = /\d+[\+]?\s*%|\$\s*\d+|\d+[\+]?\s*(?:users|clients|projects|team|members|people|customers)/g;
  const quantifiedMatches = (textLower.match(quantifiedRegex) || []).length;
  
  const impactScore = Math.min(actionCount * 2, 12) + Math.min(quantifiedMatches * 2, 8);

  // 3. Skills Breadth (max 15)
  const numSkills = data.skills?.length || 0;
  let skillsBreadthScore = 0;
  if (numSkills >= 6) skillsBreadthScore = 15;
  else if (numSkills >= 4) skillsBreadthScore = 12;
  else if (numSkills >= 2) skillsBreadthScore = 8;
  else if (numSkills >= 1) skillsBreadthScore = 4;

  // 4. Key Skills (max 15)
  const importantSkills = ["python", "machine learning", "sql", "javascript", "react", "node.js", "git", "docker", "aws", "html", "css", "java", "c++", "pandas", "numpy"];
  const keySkillsFound = (data.skills || []).filter(s => importantSkills.includes(s.toLowerCase()));
  const numKey = keySkillsFound.length;
  let keySkillsScore = 0;
  if (numKey >= 4) keySkillsScore = 15;
  else if (numKey >= 3) keySkillsScore = 12;
  else if (numKey >= 2) keySkillsScore = 8;
  else if (numKey >= 1) keySkillsScore = 4;

  // 5. Contact Completeness (max 10)
  let contactScore = 0;
  if (data.email && data.email !== "Not found") contactScore += 5;
  if (data.phone || /[\+]?[\d\s\-\(\)]{10,}/.test(text)) contactScore += 3;
  if (["linkedin", "github", "portfolio"].some(kw => textLower.includes(kw))) contactScore += 2;

  // 6. Content Depth (max 10)
  let lengthScore = 0;
  if (wordCount >= 400) lengthScore = 10;
  else if (wordCount >= 250) lengthScore = 8;
  else if (wordCount >= 150) lengthScore = 5;
  else if (wordCount >= 50) lengthScore = 3;
  else lengthScore = 1;

  // 7. Identity (max 5)
  let identityScore = 0;
  if (data.firstName && data.firstName !== "Candidate") identityScore += 3;
  if (data.lastName) identityScore += 2;

  const totalScore = Math.min(sectionsScore + impactScore + skillsBreadthScore + keySkillsScore + contactScore + lengthScore + identityScore, 100);


  // Determine Tier
  let tier;
  if (totalScore >= 80) {
    tier = { name: "Excellent", icon: "🏆", color: "#818cf8", desc: "Your resume is outstanding! It demonstrates strong technical depth and clear structure." };
  } else if (totalScore >= 60) {
    tier = { name: "Great", icon: "✨", color: "#34d399", desc: "Solid resume with good coverage. A few improvements could make it exceptional." };
  } else if (totalScore >= 40) {
    tier = { name: "Good", icon: "👍", color: "#fbbf24", desc: "A decent start, but there are areas where you can strengthen your resume." };
  } else {
    tier = { name: "Needs Work", icon: "⚠️", color: "#ef4444", desc: "Your resume needs significant improvement. Focus on technical skills and impact." };
  }

  return {
    score: totalScore,
    tier,
    breakdown: [
      { name: "Resume Sections", score: sectionsScore, max: 25, color: "#8b5cf6", icon: "📋" },
      { name: "Impact & Verbs", score: impactScore, max: 20, color: "#f97316", icon: "🎯" },
      { name: "Skills Breadth", score: skillsBreadthScore, max: 15, color: "#06b6d4", icon: "💡" },
      { name: "Key Skills", score: keySkillsScore, max: 15, color: "#a855f7", icon: "🔑" },
      { name: "Contact Info", score: contactScore, max: 10, color: "#34d399", icon: "📧" },
      { name: "Content Depth", score: lengthScore, max: 10, color: "#fbbf24", icon: "📄" },
      { name: "Identity", score: identityScore, max: 5, color: "#f472b6", icon: "🪪" }
    ],
    stats: {
      skillsCount: numSkills,
      wordCount,
      actionCount,
      sectionsCount: sectionsFoundCount
    }

  };
};
