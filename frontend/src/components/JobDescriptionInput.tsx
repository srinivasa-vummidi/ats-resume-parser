import { FC, useState } from 'react';

interface JobDescriptionInputProps {
  onAnalyze: (jobDescription: string, file: File) => void;
  isLoading: boolean;
}

const JobDescriptionInput: FC<JobDescriptionInputProps> = ({ onAnalyze, isLoading }) => {
  const [jobDescription, setJobDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = () => {
    if (file && jobDescription.trim()) {
      onAnalyze(jobDescription, file);
    }
  };

  return (
    <div className="card bg-gradient-to-r from-indigo-50 to-indigo-100 border-l-4 border-indigo-500 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Job Match Analysis</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Job Description</label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job description here..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          rows={5}
          disabled={isLoading}
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Resume</label>
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          disabled={isLoading}
          className="border border-gray-300 rounded-lg p-2 w-full"
        />
        {file && <p className="text-sm text-green-600 mt-1">✓ {file.name}</p>}
      </div>

      <button
        onClick={handleAnalyze}
        disabled={!file || !jobDescription.trim() || isLoading}
        className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white font-semibold py-2 rounded-lg transition"
      >
        {isLoading ? 'Analyzing...' : 'Analyze Match'}
      </button>
    </div>
  );
};

export default JobDescriptionInput;
