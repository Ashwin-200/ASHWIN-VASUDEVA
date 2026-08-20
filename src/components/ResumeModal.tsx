import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Car, 
  Sparkles,
  CheckCircle2,
  Award
} from 'lucide-react';
import { PERSONAL_INFO, AUTOMOBILE_VENTURE, PROJECTS_DATA, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[92vh] flex flex-col">
        
        {/* Modal Top Control Bar */}
        <div className="p-4 sm:px-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
            <h3 className="text-sm font-bold text-white font-heading">
              Ashwin Vasudev — Professional Profile & Resume
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-slate-950 text-slate-100 text-left">
          
          {/* Header Banner */}
          <div className="border-b border-slate-800 pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-xs sm:text-sm text-cyan-400 font-medium mt-1">
                  1st Year BCA Student • Aspiring Automobile Entrepreneur • Strategist & Problem Solver
                </p>
              </div>
              <div className="text-xs text-slate-400 space-y-1 font-mono-code sm:text-right">
                <div className="flex sm:justify-end items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex sm:justify-end items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{PERSONAL_INFO.formattedPhone}</span>
                </div>
                <div className="flex sm:justify-end items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="space-y-2">
            <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 font-mono-code">
              Executive Profile & Objective
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              Energetic 1st-year Bachelor of Computer Applications (BCA) candidate at CAIAS with strong aptitude in management, business planning, and creative problem solving. Currently architecting an upcoming technology-driven automobile business startup focused on aftermarket care, garage management systems, and transparent vehicle maintenance. Combines analytical computer science concepts with tactical leadership honed through competitive outdoor sports.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 font-mono-code">
              Academic Education
            </h2>
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <h3 className="text-sm font-bold text-white">
                  Bachelor of Computer Applications (BCA) — 1st Year
                </h3>
                <span className="text-xs font-mono-code text-cyan-300">2025 - 2028 (Currently Pursuing)</span>
              </div>
              <p className="text-xs text-slate-300">{PERSONAL_INFO.institution}, Bengaluru</p>
              <p className="text-[11px] text-slate-400 pt-1">
                Coursework: Programming in C/Python, Database Management Systems, Web Technologies, Computer Fundamentals, Mathematics, and Business Systems.
              </p>
            </div>
          </div>

          {/* Key Strengths Matrix */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 font-mono-code">
              Core Competencies & Strengths
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                  Management & Business Planning
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Market analysis, startup unit economics, operational roadmapping, and structured team coordination.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  Creative Problem Solving
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Lateral analysis of systemic bottlenecks, rapid prototyping, and optimizing customer touchpoints.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-emerald-400" />
                  Automobile Industry Passion
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Deep interest in vehicle lifecycle dynamics, spare parts logistics, and smart garage management.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                  BCA Software Capabilities
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  HTML5, CSS3, JavaScript, React basics, C programming, relational database schemas, and data structures.
                </p>
              </div>
            </div>
          </div>

          {/* Featured Ventures & Projects */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 font-mono-code">
              Venture & Project Portfolio
            </h2>
            
            <div className="space-y-3">
              {/* Automobile Venture */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-cyan-950/30 border border-cyan-500/30 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-cyan-400" />
                    Automobile Service & Garage Management Startup
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 uppercase">
                    In Active Planning
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Designing a digitally integrated vehicle care platform bridging car/bike owners with certified local workshops. Features digital service histories, transparent cost calculators, and streamlined garage ERP.
                </p>
              </div>

              {/* Fleet manager */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">
                    Automotive Fleet & Inventory Manager Prototype
                  </h3>
                  <span className="text-[10px] text-emerald-400 font-mono-code">BCA Study Project</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Built relational database structures to manage spare parts inventory, mechanic bay scheduling, and vehicle log books.
                </p>
              </div>

              {/* CAIAS Hub */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">
                    CAIAS Academic & Peer Study Hub
                  </h3>
                  <span className="text-[10px] text-blue-400 font-mono-code">Web Application</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Collaborative timetable and assignment manager developed for 1st-year BCA batchmates at CAIAS.
                </p>
              </div>
            </div>
          </div>

          {/* Extracurriculars & Sports */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase font-bold tracking-widest text-cyan-400 font-mono-code">
              Extracurriculars & Athletic Leadership
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Competitive player in outdoor sports including <strong className="text-white">Cricket, Football, and Badminton</strong>. These outdoor activities reinforce strategic field awareness, swift decision making under pressure, and active leadership within teams.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
