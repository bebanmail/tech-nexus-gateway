import React from 'react';
import Header from './Header';
import Footer from './Footer';
import AnimatedBackground from './AnimatedBackground';

interface PageTemplateProps {
  children: React.ReactNode;
  showFooter?: boolean;
  className?: string;
}

const PageTemplate: React.FC<PageTemplateProps> = ({ 
  children, 
  showFooter = true, 
  className = "" 
}) => {
  return (
    <div className={`page-template ${className}`}>
      <AnimatedBackground />
      <Header />
      <main className="page-main">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

export default PageTemplate;
