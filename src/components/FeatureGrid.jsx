import React from 'react';
import { Shield, GitCommit, LineChart, BellOff, Lock, Zap, ArrowUpRight } from 'lucide-react';

export default function FeatureGrid() {
  const features = [
    {
      icon: GitCommit,
      title: "Silent Standups",
      description: "Auto-aggregates daily accomplishments from Git commits, merged PRs, and Linear issue status changes into structured summaries. Zero typing required.",
      badge: "Zero Manual Entry",
      accent: "text-brand-500 bg-brand-500/10 border-brand-500/20"
    },
    {
      icon: Shield,
      title: "Calendar Focus Shield",
      description: "Automatically reserves 3.5-hour uninterrupted deep-work windows on your team's Google or Outlook calendars. Deflects non-urgent 15-minute sync requests.",
      badge: "Focus Block Protection",
      accent: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      icon: LineChart,
      title: "Objective Velocity Heatmaps",
      description: "Replaces subjective story points with objective metrics: code throughput, deep focus hours, and review response times across every sprint cycle.",
      badge: "Data-Driven Sprinting",
      accent: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    },
    {
      icon: BellOff,
      title: "Consolidated Signal Feed",
      description: "Replaces 40 random Slack notification pings with 1 concise, contextual morning briefing delivered directly to your preferred channel at 9:00 AM.",
      badge: "Zero Noise Pollution",
      accent: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20"
    }
  ];

  return (
    <section id="features" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-brand-600 dark:text-brand-400 mb-3">
            Core Engineering Architecture
          </h2>
          <p className="text-3xl sm:text-5xl font-heading font-bold text-slate-900 dark:text-white leading-tight">
            Built for engineering teams who value focus over chatter.
          </p>
          <p className="text-slate-600 dark:text-slate-400 mt-4 text-base sm:text-lg">
            Traditional status meetings fragment deep flow. PulseFlow creates quiet momentum by unifying your work tools into async intelligence.
          </p>
        </div>

        {/* 2x2 Responsive Feature Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={index}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-obsidian-card border border-slate-200 dark:border-obsidian-border shadow-sm hover:shadow-xl hover:border-brand-500/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3.5 rounded-xl ${item.accent} border flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-obsidian-surface text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-obsidian-border">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors flex items-center gap-2">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-obsidian-border/60 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  <span>Learn workflow specs</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Realistic Privacy & Security Note (Honest, No Fake Claims) */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-100/80 dark:bg-obsidian-surface/60 border border-slate-200 dark:border-obsidian-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Privacy First Architecture</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Read-only API metadata sync. Zero keylogging, zero screen recording, zero message content storage.</p>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white dark:bg-obsidian-border text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-obsidian-border self-start sm:self-auto">
            SOC2 Type II Ready
          </span>
        </div>

      </div>
    </section>
  );
}
