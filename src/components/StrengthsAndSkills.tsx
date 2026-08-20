import React, { useState } from 'react';
import { 
  Briefcase, 
  Code2, 
  Car, 
  Target, 
  Sparkles, 
  CheckCircle, 
  BarChart3, 
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const StrengthsAndSkills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].id);

  const currentCategoryData = SKILL_CATEGORIES.find((c) => c.id === activeCategory) || SKILL_CATEGORIES[0];

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Car':
        return <Car className="w-5 h-5" />;
      case 'Target':
        return <Target className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-slate-950/60">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/25 font-mono-code uppercase">
            Strengths & Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Strategic Management, Creative Solutions & Tech Skills
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            A comprehensive matrix of my managerial strengths, problem solving methodologies, computer application proficiencies, and automotive domain acumen.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                id={`skill-tab-${cat.id}`}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-850 border border-slate-800'
                }`}
              >
                <div className={`p-1 rounded-lg ${isActive ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'}`}>
                  {getCategoryIcon(cat.icon)}
                </div>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Display Panel */}
        <div className="glass-panel p-6 sm:p-9 rounded-3xl border border-slate-800 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                {getCategoryIcon(currentCategoryData.icon)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-heading">
                  {currentCategoryData.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  {currentCategoryData.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono-code text-cyan-400 bg-cyan-950/40 border border-cyan-500/20 px-3 py-1.5 rounded-xl self-start md:self-auto">
              <BarChart3 className="w-4 h-4" />
              <span>{currentCategoryData.skills.length} Evaluated Proficiencies</span>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            {currentCategoryData.skills.map((skill, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800/90 hover:border-slate-700 transition-all space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono-code font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/20">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-500 rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-300 font-light leading-relaxed">
                    {skill.description}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
                  <span>Demonstration:</span>
                  <span className="text-slate-300 font-medium">{skill.experience}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Spotlight: Ashwin's Creative Problem Solving in Action */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
              01
            </div>
            <h4 className="text-base font-bold text-white font-heading">Empirical Breakdown</h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              Deconstructing automotive and business friction points into isolated variables—whether analyzing garage labor bottlenecks or software data schemas.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
              02
            </div>
            <h4 className="text-base font-bold text-white font-heading">Resourceful Strategy</h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              Creating high-impact business and tech plans under real-world budget constraints, maximizing team productivity and return on effort.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
              03
            </div>
            <h4 className="text-base font-bold text-white font-heading">Rapid Prototyping</h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              Transforming conceptual ideas into working software prototypes, interactive margin models, and actionable field blueprints.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
