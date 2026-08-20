import React from 'react';
import { 
  Car, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp, 
  Heart, 
  GraduationCap,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 relative text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-cyan-500/20">
                AV
              </div>
              <div>
                <span className="text-lg font-bold text-white font-heading">
                  {PERSONAL_INFO.name}
                </span>
                <p className="text-xs text-cyan-400 font-mono-code">
                  1st Year BCA • CAIAS College
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light max-w-sm">
              Combining Bachelor of Computer Applications foundations with entrepreneurial management and strategic creative problem solving. Currently building an innovative automobile venture in Bengaluru.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Open for Collaboration & Startups
              </span>
            </div>
          </div>

          {/* Quick Nav Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-mono-code font-bold text-white tracking-wider">
              Explore Portfolio
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-cyan-300 transition-colors">About Ashwin</a>
              </li>
              <li>
                <a href="#venture" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <span>Automobile Venture</span>
                  <span className="px-1.5 py-0.2 text-[9px] bg-cyan-500/20 text-cyan-300 rounded font-mono-code">Upcoming</span>
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-cyan-300 transition-colors">Management & Tech Skills</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyan-300 transition-colors">Projects & Prototypes</a>
              </li>
              <li>
                <a href="#hobbies" className="hover:text-cyan-300 transition-colors">Outdoor Sports & Mindset</a>
              </li>
              <li>
                <button 
                  onClick={onOpenResume}
                  className="hover:text-cyan-300 transition-colors cursor-pointer text-left"
                >
                  Digital Resume Profile
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact Col */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-mono-code font-bold text-white tracking-wider">
              Direct Channels
            </h4>
            
            <div className="space-y-2 text-xs">
              <a 
                href={`mailto:${PERSONAL_INFO.email}`} 
                className="flex items-center gap-2 text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>

              <a 
                href={`tel:${PERSONAL_INFO.phone}`} 
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-300 transition-colors font-mono-code"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{PERSONAL_INFO.formattedPhone}</span>
              </a>

              <div className="flex items-center gap-2 text-slate-400">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>CAIAS, Bengaluru</span>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Ashwin Vasudev. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <span className="font-mono-code">BCA @ CAIAS • Automobile Business Venture</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
