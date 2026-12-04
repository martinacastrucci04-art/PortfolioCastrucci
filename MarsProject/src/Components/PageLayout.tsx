import type { ReactNode } from 'react';

// Main styles for the whole site
import '../App.css';

import Footer from './Footer';
import Header from './Header';

// What every page gives to the layout: its content and, if needed, extra styles
type PageLayoutProps = {
  children: ReactNode;
  styles?: string;
};

// Frame around every page: header, content and footer
function PageLayout({ children, styles }: PageLayoutProps) {
  return (
    <div className="site-page">
      {/* Page styles, only the project pages use them */}
      {styles && <style>{styles}</style>}

      {/* Top bar */}
      <Header />

      {/* Content of the page */}
      <main className="container">{children}</main>

      {/* Bottom of the page */}
      <Footer />
    </div>
  );
}

export default PageLayout;
