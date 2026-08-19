import React, { useState, useEffect } from 'react';
import { Zap, Sun, Moon, Menu, X } from 'lucide-react';

export default function Header({ darkMode, setDarkMode, onTriggerEasterEgg }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogoClick = () => {
    const next = clicks + 1;
    if (next >= 5) {
      onTriggerEasterEgg();
      setClicks(0);
    } else {
      setClicks(next);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      scrolled 
        ? 'py-3 bg-white/80 dark:bg-obsidian/80 backdrop-blur-md border-b border-slate-200 dark:border-obsidian-border shadow-sm' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <Zap className="w-4 h-4 fill-white" />
          </div>
          <span className="font-heading font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            PulseFlow
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold border border-brand-500/20">
              v2.4
            </span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#demo" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Product Demo</a>
          <a href="#features" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Features</a>
          <a href="#workflow" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Workflow</a>
          <a href="#faq" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">FAQ</a>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-hover border border-transparent dark:border-obsidian-border transition-colors"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <a
            href="#signup"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold text-white bg-slate-900 dark:bg-brand-500 hover:bg-slate-800 dark:hover:bg-brand-600 shadow-md transition-all active:scale-95"
          >
            Get Started Free
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden px-4 pt-3 pb-6 bg-white dark:bg-obsidian-surface border-b border-slate-200 dark:border-obsidian-border flex flex-col gap-3">
          <a href="#demo" onClick={() => setMenuOpen(false)} className="py-2 text-slate-700 dark:text-slate-200 font-medium">Product Demo</a>
          <a href="#features" onClick={() => setMenuOpen(false)} className="py-2 text-slate-700 dark:text-slate-200 font-medium">Features</a>
          <a href="#workflow" onClick={() => setMenuOpen(false)} className="py-2 text-slate-700 dark:text-slate-200 font-medium">Workflow</a>
          <a href="#faq" onClick={() => setMenuOpen(false)} className="py-2 text-slate-700 dark:text-slate-200 font-medium">FAQ</a>
          <a href="#signup" onClick={() => setMenuOpen(false)} className="text-center py-2.5 rounded-xl font-semibold text-white bg-brand-500">Get Started Free</a>
        </div>
      )}
    </header>
  );
}
