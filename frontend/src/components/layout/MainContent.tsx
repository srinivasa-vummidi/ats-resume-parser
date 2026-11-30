import { FC, ReactNode } from 'react';

interface MainContentProps {
  children: ReactNode;
}

const MainContent: FC<MainContentProps> = ({ children }) => (
  <div className="space-y-8">
    {children}
  </div>
);

export default MainContent;
