import React from 'react';
import { 
  GraduationCap, 
  Car, 
  Briefcase, 
  Lightbulb, 
  Target, 
  Activity, 
  CheckCircle2, 
  Compass, 
  BookOpen,
  TrendingUp,
  Award
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 font-mono-code uppercase">
            About Ashwin Vasudev
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Academic Grounding, Business Vision & Sports Spirit
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Discover my background as a BCA student at CAIAS, my drive for business management, and why automobiles and outdoor sports inspire my everyday work ethic.
          </p>
        </div>

        {/* 2-Column Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Deep Narrative & Academic Highlights */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Story Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-5">
              <h3 className="text-xl font-bold text-white font-heading flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                1st Year BCA at Christ Academy (CAIAS)
              </h3>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  I am currently in my first year of the <strong className="font-semibold text-white">Bachelor of Computer Applications (BCA)</strong> program at <strong className="font-semibold text-cyan-300">Christ Academy Institute for Advanced Studies (CAIAS)</strong>. My academic journey combines foundational computer science principles—ranging from programming logic, database structures, and web technologies—with practical systems thinking.
                </p>
                <p>
                  However, my focus extends far beyond code alone. I approach technology through a <strong className="font-semibold text-white">managerial and entrepreneurial lens</strong>. I believe the most impactful technological solutions come from clear business planning, deep market understanding, and relentless problem solving.
                </p>
                <p>
                  My upcoming signature project is focused on the <strong className="font-semibold text-cyan-300">Automobile & Mobility sector</strong>. I am planning and architecting a modern business framework that addresses service transparency, local garage digital operations, and vehicle maintenance reliability.
                </p>
              </div>

              {/* CAIAS Info Pill Box */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase font-mono-code text-cyan-400 font-semibold">Institutional Affiliation</p>
                  <p className="text-sm font-bold text-white mt-0.5">{PERSONAL_INFO.institution}</p>
                  <p className="text-xs text-slate-400">Department of Computer Science & Applications</p>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 shrink-0">
                  Batch: 2025 - 2028
                </div>
              </div>
            </div>

            {/* Outdoor Sports & Management Synergy */}
            <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white font-heading">Outdoor Sports & Leadership Philosophy</h4>
                  <p className="text-xs text-slate-400">How time on the field builds strategic mindset in business</p>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed font-light">
                When I’m not studying or modeling business blueprints, you will find me playing outdoor sports like <strong className="text-white font-semibold">Cricket, Football, and Badminton</strong>. Engaging in outdoor athletics has trained me in:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300"><strong className="text-white">Strategic Agility:</strong> Adapting game plans rapidly to match dynamics.</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300"><strong className="text-white">Team Synergy:</strong> Communicating effectively and playing to collective strengths.</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300"><strong className="text-white">Mental Resilience:</strong> Handling high-pressure moments with calm composure.</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300"><strong className="text-white">Stamina & Focus:</strong> Maintaining disciplined execution over long cycles.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Key Pillars & Traits */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Pillar 1: Management */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono-code text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                  Core Strength
                </span>
              </div>
              <h4 className="text-lg font-bold text-white font-heading">Management & Business Planning</h4>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Skilled at taking an ambiguous idea, breaking it down into operational milestones, calculating realistic resource needs, and coordinating people towards timely execution.
              </p>
            </div>

            {/* Pillar 2: Creative Problem Solving */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3 hover:border-blue-500/30 transition-all">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-2xl bg-blue-500/10 text-blue-400">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono-code text-blue-300 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
                  Lateral Thinking
                </span>
              </div>
              <h4 className="text-lg font-bold text-white font-heading">Creative Problem Solving</h4>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Refusing to settle for standard, inefficient methods. I enjoy analyzing root causes, experimenting with fresh workflows, and designing customer-friendly solutions.
              </p>
            </div>

            {/* Pillar 3: Automobile Business Passion */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3 hover:border-emerald-500/30 transition-all">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-400">
                  <Car className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono-code text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  Venture Focus
                </span>
              </div>
              <h4 className="text-lg font-bold text-white font-heading">Automobile Innovation</h4>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Passionate about automotive engineering, garage operations, parts logistics, and how software can bring reliability, fair pricing, and transparency to vehicle owners.
              </p>
            </div>

            {/* Pillar 4: BCA Tech Foundation */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3 hover:border-purple-500/30 transition-all">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-400">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono-code text-purple-300 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                  Tech Backbone
                </span>
              </div>
              <h4 className="text-lg font-bold text-white font-heading">Computer Applications & Coding</h4>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Applying knowledge from BCA curriculum at CAIAS in data structures, web interfaces, structured programming, and database architecture to build robust digital prototypes.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
