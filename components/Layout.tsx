
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 selection:bg-red-900 selection:text-white">
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex justify-center items-center">
          <a href="#/" className="text-xl font-bold tracking-tighter text-red-600 uppercase mono hover:text-red-500 transition-colors">
            Rail of Death
          </a>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6 py-12">
        {children}
      </main>
      <footer className="border-t border-white/5 py-8 text-center text-xs text-gray-500">
        <p>© 2025 Rail of Death Project. All Rights Reserved.</p>
        <p className="mt-2 mono">"선택은 생존의 증명이다."</p>
      </footer>
    </div>
  );
};
