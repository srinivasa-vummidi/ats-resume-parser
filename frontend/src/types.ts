export interface WorkExperience {
  company?: string;
  role?: string;
  duration?: string;
  location?: string;
  description?: string;
  achievements?: string[];
  technologies?: string[] | string;
}

export interface Education {
  degree?: string;
  institution?: string;
  year?: string;
  gpa?: string;
  field?: string;
}

export interface ResumeData {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  summary?: string;
  skills?: string[];
  work_experience?: WorkExperience[];
  education?: Education[];
}

export interface ATSScore {
  overallScore: number;
  formatting: number;
  content: number;
  keywords: number;
  details: {
    hasContactInfo: boolean;
    hasSkills: boolean;
    hasExperience: boolean;
    hasEducation: boolean;
    experienceDetail: boolean;
    technologyMentioned: boolean;
  };
}
