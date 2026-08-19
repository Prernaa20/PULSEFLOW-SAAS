import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Clock, Users, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden grid-pattern">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 dark:bg-brand-500/15 rounded-full blur-3xl pointer-events-none animate-glow-pulse" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Product Hunt / Quality Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 dark:bg-obsidian-surface border border-slate-200 dark:border-obsidian-border text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-8 shadow-sm hover:border-brand-500/40 transition-colors">
          <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-pulse"></span>
          <span className="font-semibold text-brand-600 dark:text-brand-400">PulseFlow 2.4 Is Live</span>
          <span className="text-slate-400 dark:text-slate-600">•</span>
          <span>The Silent Async Standup Engine</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        </div>

        {/* Hero Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-bold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
          Reclaim 12 Hours of <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-slate-900 via-brand-600 to-brand-500 dark:from-white dark:via-brand-400 dark:to-brand-500 bg-clip-text text-transparent">
            Deep Focus Work
          </span> Every Week.
        </h1>

        {/* Supporting Subheadline */}
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          PulseFlow turns daily engineering routines into visual momentum heatmaps and silent async standups — ending meeting fatigue without losing team alignment.
        </p>

        {/* ONE Primary Call-to-Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-8">
          <a
            href="#signup"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl text-base font-semibold text-white bg-brand-500 hover:bg-brand-600 dark:bg-brand-500 dark:hover:bg-brand-600 shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-200 group active:scale-95"
          >
            Start 14-Day Free Trial
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Reassurance Micro-Copy (No competing CTA buttons) */}
        <div className="flex items-center justify-center flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brand-500" />
            <span>2-Minute Setup</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-brand-500" />
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-brand-500" />
            <span>Native GitHub & Linear Sync</span>
          </div>
        </div>

      </div>
    </section>
  );
}
