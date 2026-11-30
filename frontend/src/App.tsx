import { useState, FC } from 'react';
import ResumeUploader from './components/ResumeUploader';
import ResumeParsedDisplay from './components/ResumeParsedDisplay';
import ATSScoreDisplay from './components/ATSScoreDisplay';
import { PageHeader, MainContent } from './components/layout';
import { ErrorAlert } from './components/common';
import { ResumeData, ATSScore } from './types';
import { calculateATSScore } from './utils/atsScore';
import './index.css';

const App: FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [atsScore, setATSScore] = useState<ATSScore | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setResumeData(null);
    setATSScore(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/parse-resume', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to parse resume');
      }

      const data: ResumeData = await response.json();
      setResumeData(data);
      
      const score = calculateATSScore(data);
      setATSScore(score);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred while parsing the resume';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!resumeData) return;

    const dataStr = JSON.stringify(resumeData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `resume-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setResumeData(null);
    setATSScore(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <PageHeader
          title="ATS Resume Parser"
          subtitle="Upload your resume to extract key information and get an ATS score"
        />

        {/* Error Alert */}
        <ErrorAlert error={error} onDismiss={() => setError(null)} />

        {/* Main Content */}
        <MainContent>
          {!resumeData && <ResumeUploader onUpload={handleUpload} isLoading={isLoading} />}

          {resumeData && (
            <>
              {atsScore && <ATSScoreDisplay atsScore={atsScore} />}
              <ResumeParsedDisplay resumeData={resumeData} onDownload={handleDownload} />
              <div className="text-center">
                <button
                  onClick={handleReset}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  Upload Another Resume
                </button>
              </div>
            </>
          )}
        </MainContent>
      </div>
    </div>
  );
};

export default App;
