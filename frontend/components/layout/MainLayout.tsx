import React from 'react';
import Header from './Header';
import Footer from './Footer';
import type { LayoutData } from '@/lib/getLayoutData';

interface MainLayoutProps {
  children: React.ReactNode;
  layoutData?: LayoutData | null;
}

/**
 * Wraps all pages with Header and Footer. layoutData is provided by each page's getStaticProps.
 */
export default function MainLayout({ children, layoutData }: MainLayoutProps) {
  return (
    <>
      <Header layoutData={layoutData} />
      <main className="min-h-screen">{children}</main>
      <Footer layoutData={layoutData} />
    </>
  );
}
