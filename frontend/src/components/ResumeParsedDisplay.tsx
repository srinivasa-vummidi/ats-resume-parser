import { FC } from 'react';
import { ResumeData } from '../types';
import { DownloadButton } from './common';
import { ResumeHeader, SkillsSection, WorkExperienceSection, EducationSection } from './sections';

interface ResumeParsedDisplayProps {
  resumeData: ResumeData | null;
  onDownload: () => void;
}

const ResumeParsedDisplay: FC<ResumeParsedDisplayProps> = ({ resumeData, onDownload }) => {
  if (!resumeData) return null;

  const { skills = [], work_experience = [], education = [] } = resumeData;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Parsed Resume</h2>
        <DownloadButton onClick={onDownload} />
      </div>

      <div className="space-y-6">
        <ResumeHeader data={resumeData} />
        <SkillsSection skills={skills} />
        <WorkExperienceSection experiences={work_experience} />
        <EducationSection education={education} />
      </div>
    </div>
  );
};

export default ResumeParsedDisplay;
