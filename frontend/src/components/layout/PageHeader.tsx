import { FC } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

const PageHeader: FC<PageHeaderProps> = ({ title, subtitle }) => (
  <div className="text-center mb-12">
    <h1 className="text-5xl font-bold text-gray-800 mb-2">{title}</h1>
    {subtitle && <p className="text-lg text-gray-600">{subtitle}</p>}
  </div>
);

export default PageHeader;
