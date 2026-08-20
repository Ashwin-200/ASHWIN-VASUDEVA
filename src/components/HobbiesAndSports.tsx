import React from 'react';
import { 
  Activity, 
  Flame, 
  Zap, 
  Shield, 
  Trophy, 
  Compass, 
  Users, 
  Timer, 
  HeartHandshake,
  CheckCircle
} from 'lucide-react';
import { HOBBIES_DATA } from '../data/portfolioData';

export const HobbiesAndSports: React.FC = () => {
  const getSportIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      default:
        return <Trophy className="w-5 h-5" />;
    }
  };

  return (
    <section id="hobbies" className="py-20 relative bg-slate-950/80 border-t border-slate-800/80">
      
      {/* Background visual accents */}
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-amber-500/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/25 font-mono-code uppercase">
            Life Beyond Code • Outdoor Sports
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Outdoor Athletics & Tactical Mindset
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Playing outdoor games is not just recreation for me—it is where strategic positioning, rapid decision making under pressure, and enduring teamwork are forged.
          </p>
        </div>

        {/* 4 Sports Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {HOBBIES_DATA.map((item) => (
            <div
              key={item.id}
              className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getSportIcon(item.icon)}
                  </div>
                  <span className="text-[10px] font-mono-code text-slate-400 bg-slate-900 px-2 py-0.5 rounded-full border border-slate-800">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white font-heading group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {item.description}
                </p>

                {/* Management Translation */}
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <p className="text-[10px] uppercase font-mono-code text-amber-400 font-bold">
                    Management Insight:
                  </p>
                  <p className="text-[11px] text-slate-300 font-light leading-snug">
                    {item.lessonsForManagement}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 text-[10px] font-mono-code bg-slate-900/60 text-slate-400 rounded-md border border-slate-800"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Athletic Mindset & Professional Synergy Banner */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Seamless Team Dynamics</h4>
                <p className="text-xs text-slate-400 mt-1 font-light leading-relaxed">
                  Athletic teamwork instills natural delegation, active listening, and rallying everyone toward a shared victory.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-400 shrink-0">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Composure Under Pressure</h4>
                <p className="text-xs text-slate-400 mt-1 font-light leading-relaxed">
                  Crucial match overs build the calm, analytical headspace needed to navigate startup pivots and deadlines.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-400 shrink-0">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Relentless Work Ethic</h4>
                <p className="text-xs text-slate-400 mt-1 font-light leading-relaxed">
                  Regular physical conditioning fosters the long-term stamina required to build lasting businesses from the ground up.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
