import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Does PulseFlow require installing desktop surveillance or keyloggers?",
      a: "Absolutely not. PulseFlow connects strictly via standard read-only OAuth APIs to GitHub, Linear, Jira, and Google Calendar. We never log keystrokes, record screens, or inspect code contents. We only analyze metadata timelines to calculate focus blocks."
    },
    {
      q: "How does PulseFlow calculate deep focus hours?",
      a: "PulseFlow analyzes commit timestamps, PR code review activity, calendar event gaps, and issue closures. When a developer works without calendar interruptions for 90+ consecutive minutes, PulseFlow registers a high-density Flow Block."
    },
    {
      q: "Can we try PulseFlow with a small team before rolling it out company-wide?",
      a: "Yes! PulseFlow offers a 14-day free trial for teams of any size without requiring a credit card. You can start with a single sub-team (e.g. 5–10 engineers) and see your meeting deflect counts immediately."
    },
    {
      q: "How does the Calendar Focus Shield work with Google Calendar / Outlook?",
      a: "Once authorized, PulseFlow dynamically creates 'Focus Block' holds on your calendar based on your team's peak productivity hours. If someone attempts to book a meeting during your focus block, PulseFlow gently suggests alternative available slots."
    },
    {
      q: "What integrations are supported out of the box?",
      a: "We natively support GitHub (Cloud & Enterprise), GitLab, Bitbucket, Linear, Jira Cloud, Slack, Microsoft Teams, Google Calendar, and Outlook Calendar. Custom webhooks are also supported."
    }
  ];

  return (
    <section id="faq" className="py-20 md:py-28 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-mono font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Transparent Answers
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-base">
            Everything you need to know about PulseFlow architecture and privacy.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="rounded-2xl bg-white dark:bg-obsidian-card border border-slate-200 dark:border-obsidian-border overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-heading font-semibold text-slate-900 dark:text-white text-base sm:text-lg">
                    {faq.q}
                  </span>
                  <div className={`p-1 rounded-lg bg-slate-100 dark:bg-obsidian-surface text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180 text-brand-500' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-100 dark:border-obsidian-border/60 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
