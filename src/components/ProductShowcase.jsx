import React, { useState } from 'react';
import { 
  BarChart3, 
  Flame, 
  MessageSquareCode, 
  Calendar, 
  GitPullRequest, 
  CheckCircle2, 
  Clock, 
  SlidersHorizontal,
  ChevronRight,
  Shield,
  Zap,
  Search,
  User,
  Filter
} from 'lucide-react';

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState('heatmap');
  const [teamSize, setTeamSize] = useState(12);

  // Dynamic calculation for micro-interaction
  const savedHoursPerMonth = Math.round(teamSize * 14.5);
  const meetingsDeflected = Math.round(teamSize * 6.2);
  const focusBoostPct = Math.min(45, 18 + Math.round(teamSize * 0.8));

  // Heatmap days mock data
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const timeSlots = ['9 AM', '11 AM', '1 PM', '3 PM', '5 PM'];

  // Intensity matrix (0: light, 1: focus, 2: peak focus, 3: meeting)
  const heatmapData = [
    [2, 2, 0, 2, 1], // Mon
    [2, 2, 2, 1, 0], // Tue
    [1, 0, 2, 2, 2], // Wed
    [2, 2, 1, 2, 2], // Thu
    [2, 1, 0, 1, 1], // Fri
  ];

  return (
    <section id="demo" className="py-16 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs uppercase tracking-widest font-mono font-bold text-brand-600 dark:text-brand-400 mb-3">
            Real-Time Product Experience
          </h2>
          <p className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 dark:text-white">
            Designed for engineers who hate status update meetings.
          </p>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-base sm:text-lg">
            Explore the live PulseFlow workspace dashboard below. No stock images — this is the actual product interface.
          </p>
        </div>

        {/* Mock Product Dashboard Container (Realistic SaaS UI Frame) */}
        <div className="rounded-2xl border border-slate-200 dark:border-obsidian-border bg-white dark:bg-obsidian-card shadow-2xl overflow-hidden transition-all duration-300">
          
          {/* Top Window Bar */}
          <div className="px-4 py-3 bg-slate-100 dark:bg-obsidian-surface border-b border-slate-200 dark:border-obsidian-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <span className="ml-3 text-xs font-mono text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
                pulseflow.app/workspace/acme-engineering
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                Live Flow Protection Active
              </span>
            </div>
          </div>

          {/* Application Sub-Header Controls */}
          <div className="p-4 sm:p-6 bg-slate-50/50 dark:bg-obsidian-card border-b border-slate-200 dark:border-obsidian-border flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-obsidian-border flex items-center justify-center text-brand-400 font-bold font-mono">
                ⚡
              </div>
              <div>
                <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base">
                  Acme Core Platform Team
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sprint 44 • 8 Engineers • 94% Focus Shield Rating
                </p>
              </div>
            </div>

            {/* View Selector Tabs */}
            <div className="flex items-center gap-1 bg-slate-200/70 dark:bg-obsidian-surface p-1 rounded-xl text-xs font-medium self-start md:self-auto">
              <button
                onClick={() => setActiveTab('heatmap')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'heatmap'
                    ? 'bg-white dark:bg-obsidian-border text-slate-900 dark:text-white shadow-sm font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5 text-brand-500" />
                Focus Heatmap
              </button>

              <button
                onClick={() => setActiveTab('standups')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'standups'
                    ? 'bg-white dark:bg-obsidian-border text-slate-900 dark:text-white shadow-sm font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <MessageSquareCode className="w-3.5 h-3.5 text-brand-500" />
                Async Standups
              </button>

              <button
                onClick={() => setActiveTab('streaks')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'streaks'
                    ? 'bg-white dark:bg-obsidian-border text-slate-900 dark:text-white shadow-sm font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                Team Streaks
              </button>
            </div>
          </div>

          {/* Main Dashboard Body */}
          <div className="p-4 sm:p-6 min-h-[380px]">
            
            {/* Tab 1: Focus Heatmap */}
            {activeTab === 'heatmap' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Metric Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-obsidian-surface border border-slate-200 dark:border-obsidian-border">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Sprint Momentum Score</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-2xl font-bold font-heading text-slate-900 dark:text-white">94/100</span>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">↑ +12% vs last sprint</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-obsidian-surface border border-slate-200 dark:border-obsidian-border">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Uninterrupted Deep Work</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-2xl font-bold font-heading text-slate-900 dark:text-white">164.5 hrs</span>
                      <span className="text-xs text-slate-500">4.1 hrs/dev/day</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-obsidian-surface border border-slate-200 dark:border-obsidian-border">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Meetings Deflected</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-2xl font-bold font-heading text-brand-600 dark:text-brand-400">42 meetings</span>
                      <span className="text-xs text-brand-600 dark:text-brand-400 font-semibold">Saved 28 hrs</span>
                    </div>
                  </div>
                </div>

                {/* Heatmap Matrix */}
                <div className="p-4 rounded-xl bg-slate-100/50 dark:bg-obsidian-surface/60 border border-slate-200 dark:border-obsidian-border">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xs font-mono uppercase font-bold text-slate-700 dark:text-slate-300">
                      Weekly Focus Density Map (Current Sprint)
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-300 dark:bg-slate-700"></span> Interrupted</span>
                      <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-brand-500/40"></span> Light Focus</span>
                      <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-brand-500"></span> Deep Flow</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-6 gap-2 text-center text-xs">
                    <div className="text-slate-400 font-mono self-center">Day / Slot</div>
                    {timeSlots.map((slot, i) => (
                      <div key={i} className="text-slate-500 font-mono py-1">{slot}</div>
                    ))}

                    {heatmapData.map((row, dayIdx) => (
                      <React.Fragment key={dayIdx}>
                        <div className="font-mono text-slate-600 dark:text-slate-400 font-medium self-center text-left pl-1">
                          {days[dayIdx]}
                        </div>
                        {row.map((val, slotIdx) => (
                          <div
                            key={slotIdx}
                            className={`h-9 rounded-lg flex items-center justify-center font-mono text-[11px] font-semibold transition-all hover:scale-105 cursor-pointer ${
                              val === 2 
                                ? 'bg-brand-500 text-white shadow-sm shadow-brand-500/30' 
                                : val === 1 
                                ? 'bg-brand-500/25 text-brand-700 dark:text-brand-300 border border-brand-500/30' 
                                : 'bg-slate-200/70 dark:bg-obsidian-border text-slate-500'
                            }`}
                            title={val === 2 ? 'Deep Flow (90+ min block)' : val === 1 ? 'Focus Block' : 'Fragmented Slot'}
                          >
                            {val === 2 ? '⚡ 90m' : val === 1 ? '45m' : '—'}
                          </div>
                        ))}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Async Standups */}
            {activeTab === 'standups' && (
              <div className="space-y-3 animate-in fade-in duration-300">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span>Auto-aggregated from Git commits & Linear activity</span>
                  <span className="font-mono text-brand-600 dark:text-brand-400">9:00 AM Daily Briefing</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-obsidian-surface border border-slate-200 dark:border-obsidian-border flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white dark:bg-brand-500/20 dark:text-brand-400 flex items-center justify-center font-bold text-xs">
                    SC
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-900 dark:text-white">Sarah Chen</span>
                      <span className="text-xs font-mono text-slate-400">10m ago • 4.5h Flow</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      Merged PR <span className="font-mono text-brand-600 dark:text-brand-400">#248 (Auth Refactor)</span>. Resolved 4 high-priority auth bottlenecks. Deflected 2 status calls today.
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-medium">
                        ✓ 3 PRs Merged
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-obsidian-border text-slate-600 dark:text-slate-400 text-[10px] font-mono">
                        GitHub Sync
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-obsidian-surface border border-slate-200 dark:border-obsidian-border flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-xs">
                    DK
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-900 dark:text-white">David K.</span>
                      <span className="text-xs font-mono text-slate-400">42m ago • 3.8h Flow</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      Closed Linear issues <span className="font-mono text-amber-600 dark:text-amber-400">ENG-104</span> and <span className="font-mono text-amber-600 dark:text-amber-400">ENG-109</span>. Focused on payment gateway integration. Next: Stripe webhook retry logic.
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-mono font-medium">
                        ✓ 2 Issues Done
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-obsidian-border text-slate-600 dark:text-slate-400 text-[10px] font-mono">
                        Linear Sync
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Team Streaks */}
            {activeTab === 'streaks' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in duration-300">
                {[
                  { name: 'Sarah Chen', role: 'Staff Engineer', streak: '18 Days', flowHours: '38.5 hrs', avatar: 'SC', color: 'from-emerald-500 to-brand-600' },
                  { name: 'David K.', role: 'Senior Frontend', streak: '14 Days', flowHours: '32.0 hrs', avatar: 'DK', color: 'from-blue-500 to-indigo-600' },
                  { name: 'Alex Rivera', role: 'Lead Designer', streak: '11 Days', flowHours: '29.4 hrs', avatar: 'AR', color: 'from-purple-500 to-pink-600' },
                  { name: 'Elena Rostova', role: 'Backend Engineer', streak: '21 Days', flowHours: '42.1 hrs', avatar: 'ER', color: 'from-amber-500 to-orange-600' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-100/70 dark:bg-obsidian-surface border border-slate-200 dark:border-obsidian-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${item.color} text-white flex items-center justify-center font-bold text-xs shadow-sm`}>
                        {item.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{item.name}</h4>
                        <p className="text-xs text-slate-500">{item.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center justify-end gap-1 text-amber-500 font-bold font-mono text-sm">
                        <Flame className="w-4 h-4 fill-amber-500" />
                        {item.streak}
                      </div>
                      <span className="text-[11px] text-slate-400 font-mono">{item.flowHours} focus</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Restrained Micro-Interaction: Interactive Team Focus Saved Calculator */}
          <div className="p-4 sm:p-6 bg-slate-100/90 dark:bg-obsidian-surface/90 border-t border-slate-200 dark:border-obsidian-border">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="team-size-slider" className="text-xs font-semibold uppercase tracking-wider font-mono text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-brand-500" />
                    Interactive Calculator: Select Your Team Size
                  </label>
                  <span className="text-sm font-bold font-mono text-brand-600 dark:text-brand-400 bg-brand-500/10 px-2.5 py-0.5 rounded-full border border-brand-500/20">
                    {teamSize} Engineers
                  </span>
                </div>

                <input
                  id="team-size-slider"
                  type="range"
                  min="3"
                  max="60"
                  value={teamSize}
                  onChange={(e) => setTeamSize(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-300 dark:bg-obsidian-border rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
              </div>

              {/* Dynamic Recalculated Live Stats */}
              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 border-slate-200 dark:border-obsidian-border">
                <div className="text-left">
                  <span className="text-[11px] text-slate-500 font-medium block">Saved Focus Time</span>
                  <span className="text-xl font-bold font-heading text-slate-900 dark:text-white font-mono">
                    {savedHoursPerMonth} hrs<span className="text-xs text-slate-400 font-sans font-normal">/mo</span>
                  </span>
                </div>

                <div className="text-left">
                  <span className="text-[11px] text-slate-500 font-medium block">Deflected Meetings</span>
                  <span className="text-xl font-bold font-heading text-brand-600 dark:text-brand-400 font-mono">
                    ~{meetingsDeflected}<span className="text-xs text-slate-400 font-sans font-normal">/mo</span>
                  </span>
                </div>

                <div className="text-left hidden sm:block">
                  <span className="text-[11px] text-slate-500 font-medium block">Flow State Boost</span>
                  <span className="text-xl font-bold font-heading text-emerald-600 dark:text-emerald-400 font-mono">
                    +{focusBoostPct}%
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
