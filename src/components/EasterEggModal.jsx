import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Terminal, X, Zap, CheckCircle, Code } from 'lucide-react';

export default function EasterEggModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      // Fire confetti cannons
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Output easter egg log to browser console
      console.log(
        '%c 🚀 PULSEFLOW DEV OVERDRIVE ACTIVATED! %c\nKonami Code detected: ↑ ↑ ↓ ↓ ← → ← → B A\nDeveloper status: 100% Flow State achieved.',
        'background: #10b981; color: #ffffff; font-weight: bold; font-size: 14px; padding: 4px 8px; rounded: 4px;',
        'color: #10b981; font-size: 12px;'
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-slate-900 border border-brand-500/50 shadow-2xl text-white shadow-brand-500/20">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-2xl bg-gradient-to-tr from-brand-400 to-emerald-600 text-white shadow-lg shadow-brand-500/40 animate-bounce">
            <Zap className="w-8 h-8 fill-white" />
          </div>

          <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 text-xs font-mono font-bold tracking-wider uppercase block mb-2">
            Easter Egg Unlocked 🎉
          </span>

          <h3 className="text-2xl font-heading font-bold mb-3">
            PulseFlow Turbo Overdrive Mode
          </h3>

          <p className="text-slate-300 text-sm mb-6 leading-relaxed">
            You discovered the secret Konami Code sequence (<code className="text-brand-400 font-mono">↑ ↑ ↓ ↓ ← → ← → B A</code>)! Your browser console has received developer authorization credentials.
          </p>

          {/* Dev Terminal Box */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-left text-xs space-y-2 mb-6">
            <div className="flex items-center gap-2 text-slate-500 border-b border-slate-800 pb-2">
              <Terminal className="w-4 h-4 text-brand-400" />
              <span>pulseflow-debug-shell --overdrive</span>
            </div>
            <div className="text-emerald-400 font-semibold">[SUCCESS] Konami sequence verified</div>
            <div className="text-slate-300">[INFO] Deflecting all 9:00 AM status meetings...</div>
            <div className="text-slate-300">[INFO] Generating 100% deep-focus matrix...</div>
            <div className="text-amber-400">[TURBO] Velocity boost set to 2.4x</div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl font-semibold text-white bg-brand-500 hover:bg-brand-600 shadow-lg shadow-brand-500/30 transition-all active:scale-95"
          >
            Back to PulseFlow
          </button>
        </div>

      </div>
    </div>
  );
}
