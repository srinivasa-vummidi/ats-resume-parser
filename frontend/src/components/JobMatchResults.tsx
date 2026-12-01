import { FC } from 'react';

interface JobMatchResults {
  keyword_match: {
    matched: string[];
    missing: string[];
    match_score: number;
  };
}

const JobMatchResults: FC<{ results: JobMatchResults }> = ({ results }) => {
  const { keyword_match } = results;
  const matchScore = keyword_match.match_score;

  return (
    <div className="card bg-gradient-to-r from-green-50 to-green-100 border-l-4 border-green-500 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Match Analysis</h2>
      
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-semibold">Job Match Score</span>
          <span className="text-2xl font-bold text-green-600">{matchScore}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div className="bg-green-500 h-3 rounded-full" style={{ width: `${matchScore}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold text-green-700 mb-2">Matched Skills ({keyword_match.matched.length})</h3>
          <div className="space-y-1">
            {keyword_match.matched.map((skill, i) => (
              <div key={i} className="text-sm text-green-700 bg-green-100 px-2 py-1 rounded">
                ✓ {skill}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-orange-700 mb-2">Missing Skills ({keyword_match.missing.length})</h3>
          <div className="space-y-1">
            {keyword_match.missing.map((skill, i) => (
              <div key={i} className="text-sm text-orange-700 bg-orange-100 px-2 py-1 rounded">
                ✗ {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobMatchResults;
