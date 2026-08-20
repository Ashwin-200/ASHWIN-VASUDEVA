import React from 'react';
import { 
  Car, 
  Sparkles, 
  ArrowRight, 
  Mail, 
  Phone, 
  Copy, 
  Check, 
  Briefcase, 
  GraduationCap, 
  Activity, 
  Compass,
  FileText
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onCopyText: (text: string, label: string) => void;
  copiedLabel: string | null;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCopyText, copiedLabel, onOpenResume }) => {
  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] pt-28 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Background Decorative Gradients & Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/15 via-blue-600/10 to-indigo-600/15 blur-[120px] rounded-full"></div>
        <div className="absolute -top-10 right-10 w-72 h-72 bg-blue-500/10 blur-[90px] rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full"></div>
        
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text Column */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                <GraduationCap className="w-3.5 h-3.5" />
                1st Year BCA @ CAIAS
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/25">
                <Car className="w-3.5 h-3.5" />
                Upcoming Automobile Venture
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Open for Opportunities & Collaborations
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-widest text-slate-400 font-semibold font-mono-code">
                Personal Portfolio & Venture Blueprint
              </h2>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-heading leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">{PERSONAL_INFO.name}</span>
              </h1>
            </div>

            {/* High-impact description */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-light">
              Pursuing my <strong className="font-semibold text-white">1st Year BCA at CAIAS</strong>, blending technology fundamentals with strong acumen in <span className="text-cyan-300 font-medium">Management</span>, <span className="text-cyan-300 font-medium">Business Planning</span>, and <span className="text-cyan-300 font-medium">Creative Problem Solving</span>. Currently architecting an innovative business venture in the <strong className="font-semibold text-white">Automobile & Mobility sector</strong>.
            </p>

            {/* Quick Contact & Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#venture"
                id="hero-explore-venture-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Car className="w-4 h-4" />
                <span>Explore Automobile Venture</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700/80 hover:border-slate-600 transition-all cursor-pointer"
              >
                <span>View Skills & Projects</span>
              </a>

              <button
                onClick={onOpenResume}
                id="hero-resume-modal-btn"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 font-medium text-sm border border-slate-800 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Resume Profile</span>
              </button>
            </div>

            {/* Interactive Direct Contact Chips */}
            <div className="pt-3 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl">
              {/* Email Chip */}
              <div 
                id="hero-email-chip"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-colors group"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate text-left">
                    <p className="text-[10px] uppercase font-mono-code text-slate-400">Email Address</p>
                    <a 
                      href={`mailto:${PERSONAL_INFO.email}`} 
                      className="text-xs font-semibold text-slate-200 hover:text-cyan-300 truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => onCopyText(PERSONAL_INFO.email, 'Email')}
                  title="Copy Email"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {copiedLabel === 'Email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Phone Chip */}
              <div 
                id="hero-phone-chip"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-colors group"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="truncate text-left">
                    <p className="text-[10px] uppercase font-mono-code text-slate-400">Direct Phone / WhatsApp</p>
                    <a 
                      href={`tel:${PERSONAL_INFO.phone}`} 
                      className="text-xs font-semibold text-slate-200 hover:text-emerald-300 block font-mono-code"
                    >
                      {PERSONAL_INFO.formattedPhone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => onCopyText(PERSONAL_INFO.phone, 'Phone')}
                  title="Copy Phone Number"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {copiedLabel === 'Phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Card & Venture Teaser */}
          <div className="lg:col-span-5">
            <div className="relative">
              
              {/* Outer decorative ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-3xl blur-sm opacity-30 group-hover:opacity-60 transition duration-1000"></div>

              {/* Main Card */}
              <div className="relative glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/80 shadow-2xl space-y-6">
                
                {/* Profile Header Block */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-cyan-500/30">
                      AV
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-heading">
                        Ashwin Vasudev
                      </h3>
                      <p className="text-xs text-cyan-400 font-medium flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                        CAIAS • BCA 1st Year (2025-28)
                      </p>
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-[11px] font-mono-code text-slate-300">
                    ID: 260144
                  </div>
                </div>

                {/* Core Strengths Highlights */}
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono-code flex items-center justify-between">
                    <span>Key Competencies & Pillars</span>
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  </p>

                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0 mt-0.5">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-100">Management & Business Planning</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Strategic roadmap design, operational efficiency, and venture economics.</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-100">Creative Problem Solving</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Lateral thinking to overcome technical & commercial roadblocks.</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5">
                        <Car className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-100">Automobile Domain Passion</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Focusing on modernizing automotive workshops, parts, and maintenance ecosystems.</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-100">Outdoor Sports & Leadership</h4>
                        <p className="text-xs text-slate-400 mt-0.5">High-energy team player with stamina, focus, and strategic match agility.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Venture Teaser Footnote */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-slate-900 to-cyan-950/40 border border-cyan-500/20 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono-code font-bold text-cyan-400 block">Upcoming Startup Project</span>
                    <span className="text-xs font-semibold text-slate-200">Automobile Tech & Workshop Network</span>
                  </div>
                  <a
                    href="#venture"
                    className="text-xs font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1 bg-cyan-500/10 px-2.5 py-1.5 rounded-lg border border-cyan-500/30"
                  >
                    Details <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Bottom Quick Stats Bento Strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div 
              key={idx}
              className="glass-panel p-4 rounded-2xl border border-slate-800/90 text-center hover:border-slate-700 transition-colors"
            >
              <p className="text-xs text-slate-400 font-mono-code">{stat.label}</p>
              <p className="text-lg font-bold text-white font-heading mt-1">{stat.value}</p>
              <p className="text-[11px] text-cyan-400 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
