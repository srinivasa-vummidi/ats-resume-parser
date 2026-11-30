import { FC } from 'react';
import { Education } from '../../types';
import { SectionCard, SectionHeader } from '../common';

const EducationSection: FC<{ education: Education[] }> = ({ education }) => {
  if (!education || education.length === 0) return null;
  return (
    <SectionCard>
      <SectionHeader icon={<svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 1.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.707.707a1 1 0 001.414-1.414l-7-7z" /></svg>} title="Education" />
      <div className="space-y-4">
        {education.map((edu, idx) => (
          <div key={idx} className="bg-gradient-to-r from-green-50 to-transparent border-l-4 border-green-500 p-4 rounded">
            <h3 className="text-xl font-bold text-gray-800">{edu.degree || 'N/A'}</h3>
            <p className="text-green-600 font-semibold text-lg">{edu.institution || 'N/A'}</p>
            <p className="text-sm text-gray-600 mt-1"><span className="font-semibold">Year:</span> {edu.year || 'N/A'}</p>
            {edu.gpa && (<p className="text-sm text-gray-600"><span className="font-semibold">GPA:</span> {edu.gpa}</p>)}
            {edu.field && (<p className="text-sm text-gray-600"><span className="font-semibold">Field:</span> {edu.field}</p>)}
          </div>
        ))}
      </div>
    </SectionCard>
  );
};
export default EducationSection;
