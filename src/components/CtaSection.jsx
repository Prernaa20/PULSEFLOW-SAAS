import React from 'react';
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function CtaSection() {
  return (
    <section id="signup" className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="relative rounded-3xl bg-slate-900 dark:bg-obsidian-card border border-slate-800 dark:border-obsidian-border p-8 sm:p-14 text-center overflow-hidden shadow-2xl">
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono font-semibold mb-6">
              <Zap className="w-4 h-4 text-brand-400 fill-brand-400" />
              Kill Meeting Fatigue Forever
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight leading-tight mb-6">
              Ready to give your engineers their deep focus hours back?
            </h2>

            <p className="text-slate-300 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Join modern engineering teams using PulseFlow to automate status updates, shield deep focus blocks, and ship faster.
            </p>

            {/* ONE Primary Call-to-Action Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-6">
              <a
                href="#signup-complete"
                onClick={(e) => {
                  e.preventDefault();
                  alert("🎉 Welcome to PulseFlow! Your 14-day trial environment has been initiated.");
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-semibold text-white bg-brand-500 hover:bg-brand-600 shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-200 group active:scale-95"
              >
                Start Your 14-Day Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-400" />
                No credit card required
              </span>
              <span>•</span>
              <span>Cancel anytime</span>
              <span>•</span>
              <span>2-minute setup</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
