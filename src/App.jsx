import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import FeatureGrid from './components/FeatureGrid';
import WorkflowSection from './components/WorkflowSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import EasterEggModal from './components/EasterEggModal';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('pulseflow_theme');
    if (saved !== null) {
      return saved === 'dark';
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const [konamiIndex, setKonamiIndex] = useState(0);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pulseflow_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('pulseflow_theme', 'light');
    }
  }, [darkMode]);

  // Konami code easter egg listener
  useEffect(() => {
    const code = [
      'ArrowUp', 'ArrowUp', 
      'ArrowDown', 'ArrowDown', 
      'ArrowLeft', 'ArrowRight', 
      'ArrowLeft', 'ArrowRight', 
      'b', 'a'
    ];

    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === code[konamiIndex].toLowerCase()) {
        const next = konamiIndex + 1;
        if (next === code.length) {
          setEasterEggOpen(true);
          setKonamiIndex(0);
        } else {
          setKonamiIndex(next);
        }
      } else {
        setKonamiIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIndex]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-obsidian text-slate-900 dark:text-slate-100 font-sans antialiased transition-colors duration-200">
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onTriggerEasterEgg={() => setEasterEggOpen(true)}
      />

      <main>
        <Hero />
        <ProductShowcase />
        <FeatureGrid />
        <WorkflowSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer onTriggerEasterEgg={() => setEasterEggOpen(true)} />

      <EasterEggModal 
        isOpen={easterEggOpen} 
        onClose={() => setEasterEggOpen(false)} 
      />
    </div>
  );
}
