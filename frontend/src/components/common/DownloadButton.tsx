import { FC } from 'react';

interface DownloadButtonProps {
  onClick: () => void;
  label?: string;
}

const DownloadButton: FC<DownloadButtonProps> = ({ onClick, label = 'Download JSON' }) => (
  <button
    onClick={onClick}
    className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2"
  >
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
    {label}
  </button>
);

export default DownloadButton;
