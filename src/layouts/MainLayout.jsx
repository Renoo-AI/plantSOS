import React from 'react';
import Navigation from '../components/Navigation';
import ThemeToggle from '../components/ThemeToggle';
import { useLocation } from 'react-router-dom';

export default function MainLayout({ children }) {
  const location = useLocation();
  const isScanner = location.pathname === '/scanner';
  const isPro = location.pathname === '/pro';

  // For Scanner and Pro pages, we might want a different layout on desktop vs mobile
  // But generally, the sidebar should be present on desktop for all pages except maybe full-screen immersive ones like Scanner?
  // Let's keep the sidebar on desktop for consistency, but maybe hide it for Scanner if we want a full "app-like" experience.
  // Actually, standard web app pattern is sidebar always visible on desktop.

  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-300">
      {/* Navigation (Sidebar on Desktop, Bottom Bar on Mobile) */}
      {!isScanner && !isPro && <Navigation />}

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col relative w-full ${!isScanner && !isPro ? 'md:pl-64' : ''}`}>

        {/* Desktop Header for Theme Toggle & User Profile (Hidden on Mobile usually, but let's show it on desktop) */}
        <header className="hidden md:flex items-center justify-end p-4 gap-4 sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
          <ThemeToggle />
          <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-surface-dark overflow-hidden ring-2 ring-slate-200 dark:ring-white/10 hover:ring-primary transition-all cursor-pointer">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXyXbVwJ_q_iYHpqP6dGZIwVD2pIT8GgfRFQEmdMZRiLjcq6BMS6cE4U41GagV2BXB1LlgGW9lgPF8uQE0lnLrMSc-hi6qZVaGIAkouVMaSOHMHT_RjRVpKBlZ3e3BgGWVuBo8pjea8cTSGh9MzoSrFRGl_upMGcC09RHRZd6GMDgsmWMab1BPJPqGpuJHEz2aaet8XCy2QPEMiwAIh1U9TgxQmAs4RTUtccKgwSzl5xXz3K9wFHvnFMy6X95m8yzQaLzWnhFI0g"/>
          </div>
        </header>

        {/* Content Wrapper */}
        <main className={`flex-1 w-full mx-auto ${isScanner || isPro ? 'max-w-full' : 'max-w-5xl p-4 md:p-8'}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
