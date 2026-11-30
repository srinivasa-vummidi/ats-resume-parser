import { FC, ReactNode } from 'react';

interface SectionHeaderProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
}

const SectionHeader: FC<SectionHeaderProps> = ({ icon, title, subtitle }) => (
  <div>
    <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
      {icon}
      {title}
    </h2>
    {subtitle && <p className="text-sm text-gray-600 mb-4">{subtitle}</p>}
  </div>
);

export default SectionHeader;
