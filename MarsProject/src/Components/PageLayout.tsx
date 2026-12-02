import type { ReactNode } from 'react';

import '../App.css';

import Footer from './Footer';
import Header from './Header';

type PageLayoutProps = {
  children: ReactNode;
  styles?: string;
};

function PageLayout({ children, styles }: PageLayoutProps) {
  return (
    <div className="site-page">
      {styles && <style>{styles}</style>}

      <Header />

      <main className="container">{children}</main>

      <Footer />
    </div>
  );
}

export default PageLayout;
