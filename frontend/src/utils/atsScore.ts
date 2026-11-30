import { ResumeData, ATSScore } from '../types';

export const calculateATSScore = (resumeData: ResumeData): ATSScore => {
  let formattingScore = 0, contentScore = 0, keywordScore = 0;
  const details = { hasContactInfo: false, hasSkills: false, hasExperience: false, hasEducation: false, experienceDetail: false, technologyMentioned: false };

  if (resumeData.name) formattingScore += 5;
  if (resumeData.email) { formattingScore += 5; details.hasContactInfo = true; }
  if (resumeData.phone) formattingScore += 5;
  if (resumeData.location) formattingScore += 5;

  if (resumeData.skills && resumeData.skills.length > 0) { contentScore += 10; details.hasSkills = true; if (resumeData.skills.length >= 10) { contentScore += 5; keywordScore += 5; } }

  if (resumeData.work_experience && resumeData.work_experience.length > 0) { contentScore += 10; details.hasExperience = true; let detailCount = 0; resumeData.work_experience.forEach((exp) => { if (exp.company) detailCount++; if (exp.role) detailCount++; if (exp.description) detailCount++; if (exp.achievements && exp.achievements.length > 0) detailCount++; }); if (detailCount >= 8) { contentScore += 10; details.experienceDetail = true; } else if (detailCount >= 4) { contentScore += 5; details.experienceDetail = true; } let techCount = 0; resumeData.work_experience.forEach((exp) => { if (exp.technologies) { const techArray = Array.isArray(exp.technologies) ? exp.technologies : exp.technologies.split(','); techCount += techArray.length; } }); if (techCount > 0) { keywordScore += 10; details.technologyMentioned = true; } }

  if (resumeData.education && resumeData.education.length > 0) { contentScore += 15; details.hasEducation = true; }
  if (resumeData.summary) contentScore += 10;

  const resumeText = JSON.stringify(resumeData).toLowerCase();
  const atsKeywords = ['experience', 'skilled', 'proficient', 'responsible', 'developed', 'managed', 'led', 'implemented', 'designed', 'achieved', 'improved', 'collaborated', 'technical'];
  const keywordCount = atsKeywords.filter((keyword) => resumeText.includes(keyword)).length;
  keywordScore += Math.min(keywordCount * 1.5, 20);

  const formatting = Math.min(formattingScore, 20);
  const content = Math.min(contentScore, 40);
  const keywords = Math.min(keywordScore, 20);
  const overallScore = Math.min(Math.round((formatting + content + keywords) / 0.8), 100);

  return { overallScore, formatting, content, keywords, details };
};

export const getScoreColor = (score: number): string => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  if (score >= 40) return 'text-orange-600';
  return 'text-red-600';
};

export const getScoreBgColor = (score: number): string => {
  if (score >= 80) return 'bg-green-50 border-green-300';
  if (score >= 60) return 'bg-yellow-50 border-yellow-300';
  if (score >= 40) return 'bg-orange-50 border-orange-300';
  return 'bg-red-50 border-red-300';
};
