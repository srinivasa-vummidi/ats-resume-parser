import { FC } from 'react';
import { WorkExperience } from '../../types';
import { SectionCard, SectionHeader } from '../common';

const WorkExperienceSection: FC<{ experiences: WorkExperience[] }> = ({ experiences }) => {
  if (!experiences || experiences.length === 0) return null;
  return (
    <SectionCard>
      <SectionHeader icon={<svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A4.5 4.5 0 0010 20h-8a2 2 0 01-2-2V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" /></svg>} title="Work Experience" />
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <div key={idx} className="bg-gradient-to-r from-orange-50 to-transparent border-l-4 border-orange-500 p-4 rounded">
            <div className="flex justify-between items-start mb-2">
              <div><h3 className="text-xl font-bold text-gray-800">{exp.role || 'N/A'}</h3><p className="text-orange-600 font-semibold text-lg">{exp.company || 'N/A'}</p></div>
              <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded">{exp.duration || 'N/A'}</span>
            </div>
            {exp.location && (<p className="text-sm text-gray-600 mb-2">{exp.location}</p>)}
            {exp.description && (<p className="text-gray-700 mt-3 text-sm">{exp.description}</p>)}
            {exp.achievements && exp.achievements.length > 0 && (<div className="mt-3"><p className="text-sm font-semibold text-gray-700 mb-2">Achievements:</p><ul className="text-sm text-gray-600 space-y-1 ml-2">{exp.achievements.map((a, i) => (<li key={i}>• {a}</li>))}</ul></div>)}
            {exp.technologies && (<div className="mt-3 flex flex-wrap gap-1">{(Array.isArray(exp.technologies) ? exp.technologies : exp.technologies.split(',')).map((t, i) => (<span key={i} className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded">{typeof t === 'string' ? t.trim() : t}</span>))}</div>)}
          </div>
        ))}
      </div>
    </SectionCard>
  );
};
export default WorkExperienceSection;
