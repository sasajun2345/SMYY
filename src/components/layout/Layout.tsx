import React from 'react';
import { Header } from '../common/Header';
import { Footer } from '../common/Footer';
import { BackToTopCat } from '../common/BackToTopCat';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow pt-16">
        {children}
      </main>
      <Footer />
      <BackToTopCat />
    </div>
  );
};