import React from 'react';
import { Link2, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';

export default function WorkflowSection() {
  const steps = [
    {
      number: "01",
      icon: Link2,
      title: "Connect Your Stack",
      description: "1-click OAuth integration with GitHub, GitLab, Linear, Jira, and Google Calendar. No complex server scripts or webhooks configuration needed.",
      tag: "2 Min Setup"
    },
    {
      number: "02",
      icon: Cpu,
      title: "Automated Flow Shield",
      description: "PulseFlow continuously aggregates commit timelines, PR review speed, and calendar slots to build silent focus windows automatically.",
      tag: "Background Engine"
    },
    {
      number: "03",
      icon: Sparkles,
      title: "Ship Without Meetings",
      description: "Get comprehensive daily velocity reports, streak counters, and async standups delivered to your team without standing up once.",
      tag: "100% Async"
    }
  ];

  return (
    <section id="workflow" className="py-20 md:py-28 relative bg-slate-100/50 dark:bg-obsidian-surface/40 border-y border-slate-200/80 dark:border-obsidian-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-brand-600 dark:text-brand-400 mb-3">
            Streamlined Execution Flow
          </h2>
          <p className="text-3xl sm:text-5xl font-heading font-bold text-slate-900 dark:text-white leading-tight">
            How PulseFlow eliminates meeting fatigue in 3 steps.
          </p>
        </div>

        {/* 3 Steps Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx} 
                className="relative p-6 sm:p-8 rounded-2xl bg-white dark:bg-obsidian-card border border-slate-200 dark:border-obsidian-border shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-bold text-slate-300 dark:text-obsidian-border">
                      {step.number}
                    </span>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                      {step.tag}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-white dark:bg-brand-500/20 dark:text-brand-400 flex items-center justify-center mb-6">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white mb-3">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-obsidian-border/60 flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Fully Automated Sync</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
