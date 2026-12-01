import { useState, FC } from 'react';
import ResumeUploader from './components/ResumeUploader';
import ResumeParsedDisplay from './components/ResumeParsedDisplay';
import ATSScoreDisplay from './components/ATSScoreDisplay';
import JobDescriptionInput from './components/JobDescriptionInput';
import JobMatchResults from './components/JobMatchResults';
import { PageHeader, MainContent } from './components/layout';
import { ErrorAlert } from './components/common';
import { ResumeData, ATSScore } from './types';
import { calculateATSScore } from './utils/atsScore';
import './index.css';

const App: FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [atsScore, setATSScore] = useState<ATSScore | null>(null);
  const [jobMatchResults, setJobMatchResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setResumeData(null);
    setATSScore(null);
    setJobMatchResults(null);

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
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeJobMatch = async (jobDescription: string, file: File) => {
    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_description', jobDescription);

    try {
      const response = await fetch('http://localhost:8000/analyze-resume-match?job_description=' + encodeURIComponent(jobDescription), {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to analyze');
      const results = await response.json();
      setJobMatchResults(results);
    } catch (err) {
      setError('Failed to analyze job match');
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
    setJobMatchResults(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <PageHeader
          title="Resume Parser & Job Matcher"
          subtitle="Upload your resume and get ATS score or match against job descriptions"
        />

        <ErrorAlert error={error} onDismiss={() => setError(null)} />

        <MainContent>
          {!resumeData && <ResumeUploader onUpload={handleUpload} isLoading={isLoading} />}

          {resumeData && (
            <>
              {atsScore && <ATSScoreDisplay atsScore={atsScore} />}
              <JobDescriptionInput onAnalyze={handleAnalyzeJobMatch} isLoading={isLoading} />
              {jobMatchResults && <JobMatchResults results={jobMatchResults} />}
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
