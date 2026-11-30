import { FC } from 'react';
import { ResumeData } from '../../types';

interface ResumeHeaderProps {
  data: ResumeData;
}

const ResumeHeader: FC<ResumeHeaderProps> = ({ data }) => {
  const { name, email, phone, location, summary } = data;
  return (
    <div className="card bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-500">
      <div className="mb-4">
        <h1 className="text-4xl font-bold text-gray-800">{name || 'N/A'}</h1>
      </div>
      <div className="flex flex-wrap gap-6 text-gray-700 mb-4">
        {email && (<div className="flex items-center gap-2"><svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg><span>{email}</span></div>)}
        {phone && (<div className="flex items-center gap-2"><svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.058.3.102.605.102.924 0 1.69.56 3.25 1.502 4.512l1.215-.812c.336-.224.765-.139.986.274l2.219 3.453a1 1 0 01-.301 1.37l-1.36.68c1.07.571 2.228.959 3.471.959 1.242 0 2.401-.388 3.471-.959l-1.36-.68a1 1 0 01-.301-1.37l2.219-3.453a1 1 0 01.986-.274l1.215.812c.942-1.262 1.502-2.822 1.502-4.512 0-.319-.044-.624-.102-.924l-1.548-.773a1 1 0 01-.54-1.06l.74-4.435a1 1 0 01.986-.836h2.153a1 1 0 011 1v2h2V3z" /></svg><span>{phone}</span></div>)}
        {location && (<div className="flex items-center gap-2"><svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg><span>{location}</span></div>)}
      </div>
      {summary && (<div className="bg-blue-50 rounded p-3 border border-blue-200"><p className="text-gray-700 text-sm italic">{summary}</p></div>)}
    </div>
  );
};
export default ResumeHeader;
