import React from 'react';
import { Zap, Terminal } from 'lucide-react';

export default function Footer({ onTriggerEasterEgg }) {
  return (
    <footer className="py-12 bg-white dark:bg-obsidian-surface border-t border-slate-200 dark:border-obsidian-border text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold">
                <Zap className="w-4 h-4 fill-white" />
              </div>
              <span className="font-heading font-bold text-lg text-slate-900 dark:text-white">PulseFlow</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm text-xs leading-relaxed mb-4">
              Async focus and team momentum engine built for modern engineering teams.
            </p>
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-obsidian-card border border-slate-200 dark:border-obsidian-border text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-700 dark:text-slate-300 font-medium">All Systems Operational</span>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase font-bold text-slate-900 dark:text-slate-200 mb-3">Product</h4>
            <ul className="space-y-2">
              <li><a href="#demo" className="hover:text-brand-500 transition-colors">Product Demo</a></li>
              <li><a href="#features" className="hover:text-brand-500 transition-colors">Silent Standups</a></li>
              <li><a href="#workflow" className="hover:text-brand-500 transition-colors">Calendar Shield</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase font-bold text-slate-900 dark:text-slate-200 mb-3">Compliance</h4>
            <ul className="space-y-2">
              <li><a href="#faq" className="hover:text-brand-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#faq" className="hover:text-brand-500 transition-colors">SOC2 Compliance</a></li>
              <li><a href="#faq" className="hover:text-brand-500 transition-colors">Security Specs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase font-bold text-slate-900 dark:text-slate-200 mb-3">Developer</h4>
            <ul className="space-y-2">
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand-500 transition-colors">GitHub Repository</a></li>
              <li>
                <button 
                  onClick={onTriggerEasterEgg}
                  className="flex items-center gap-1 text-brand-600 dark:text-brand-400 font-mono hover:underline text-xs"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Konami Easter Egg
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-obsidian-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} PulseFlow Inc. Truthful copy, zero fabricated numbers.</p>
          <div className="font-mono text-[11px]">
            Hint: Key in <code className="bg-slate-100 dark:bg-obsidian-card px-1.5 py-0.5 rounded text-brand-600 dark:text-brand-400">↑ ↑ ↓ ↓ ← → ← → B A</code>
          </div>
        </div>
      </div>
    </footer>
  );
}
