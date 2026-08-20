import React, { useState } from 'react';
import { 
  Car, 
  ShieldCheck, 
  Wrench, 
  Calculator, 
  Navigation, 
  TrendingUp, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Gauge,
  Clock,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { AUTOMOBILE_VENTURE } from '../data/portfolioData';

export const AutomobileVentureShowcase: React.FC = () => {
  // Interactive Simulator State for Ashwin's Automobile Business Model
  const [vehicleType, setVehicleType] = useState<'hatchback' | 'sedan' | 'suv' | 'twowheeler'>('sedan');
  const [servicePackage, setServicePackage] = useState<'periodic' | 'diagnostics' | 'brake' | 'fleet'>('periodic');
  const [isGenuineParts, setIsGenuineParts] = useState(true);

  // Dynamic calculations for the simulator
  const pricingMatrix = {
    twowheeler: { periodic: 850, diagnostics: 450, brake: 600, fleet: 1200, baseLabor: 300 },
    hatchback: { periodic: 3200, diagnostics: 1200, brake: 2400, fleet: 4500, baseLabor: 800 },
    sedan: { periodic: 4400, diagnostics: 1500, brake: 3100, fleet: 6000, baseLabor: 1000 },
    suv: { periodic: 5800, diagnostics: 1800, brake: 4200, fleet: 7800, baseLabor: 1400 }
  };

  const currentPrice = pricingMatrix[vehicleType][servicePackage];
  const partsMultiplier = isGenuineParts ? 1.0 : 0.8;
  const estimatedTotal = Math.round(currentPrice * partsMultiplier);
  const estimatedSavings = Math.round(estimatedTotal * 0.22); // ~22% saved vs traditional opaque markups
  const partnerGarageMargin = Math.round(estimatedTotal * 0.35); // 35% margin for local mechanics

  return (
    <section id="venture" className="py-24 relative overflow-hidden bg-slate-900/40 border-y border-slate-800/80">
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500/15 to-blue-500/15 text-cyan-300 border border-cyan-500/30 font-mono-code uppercase">
            <Car className="w-3.5 h-3.5 text-cyan-400" />
            <span>Signature Upcoming Project • Business Venture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Automobile Business & Tech Venture
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
            Combining BCA software architecture with rigorous business management to create a transparent, digital-first automobile care and garage ecosystem.
          </p>
        </div>

        {/* Executive Overview Banner */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 shadow-2xl relative overflow-hidden mb-16">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-cyan-400 font-mono-code uppercase bg-cyan-950/60 px-2.5 py-1 rounded-md border border-cyan-500/30">
                  Concept in Development
                </span>
                <span className="text-xs text-slate-400 font-mono-code">
                  Founder: Ashwin Vasudev (CAIAS BCA)
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
                {AUTOMOBILE_VENTURE.tagline}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                {AUTOMOBILE_VENTURE.vision}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                {AUTOMOBILE_VENTURE.targetMarket.map((market, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 font-medium"
                  >
                    • {market}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3.5">
              <p className="text-xs uppercase font-mono-code text-cyan-400 font-bold">Venture Highlights</p>
              
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">Industry:</span>
                  <span className="font-bold text-white">Automotive Aftermarket & Tech</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">Current Phase:</span>
                  <span className="font-bold text-cyan-300">Planning & Prototype Design</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">Primary Market:</span>
                  <span className="font-bold text-white">Bengaluru & Urban Metros</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">Core Value:</span>
                  <span className="font-bold text-emerald-400">100% Price Transparency</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Strategic Pillars */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h3 className="text-2xl font-bold text-white font-heading">
              Strategic Solution Architecture
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              How Ashwin's creative problem solving addresses the largest pain points in automobile care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AUTOMOBILE_VENTURE.solutionPillars.map((pillar, idx) => (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    {pillar.icon === 'ShieldCheck' && <ShieldCheck className="w-6 h-6" />}
                    {pillar.icon === 'Wrench' && <Wrench className="w-6 h-6" />}
                    {pillar.icon === 'Calculator' && <Calculator className="w-6 h-6" />}
                    {pillar.icon === 'Navigation' && <Navigation className="w-6 h-6" />}
                  </div>
                  <h4 className="text-base font-bold text-white font-heading">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] font-mono-code text-cyan-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Strategic Advantage</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Feature: Automobile Model & Service Margin Simulator */}
        <div className="glass-panel p-6 sm:p-9 rounded-3xl border border-slate-700/80 shadow-2xl mb-16">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-8">
            <span className="text-xs font-mono-code uppercase font-bold text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30">
              Interactive Prototype Sandbox
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Test Ashwin's Transparent Service Estimator Concept
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light">
              Explore how this platform calculates clear consumer pricing, workshop labor allocation, and genuine parts margins in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Simulator Controls */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Vehicle Type Selection */}
              <div className="space-y-2.5">
                <label className="text-xs font-semibold uppercase font-mono-code text-slate-300">
                  1. Select Vehicle Segment:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'twowheeler', label: '2-Wheeler / Bike' },
                    { id: 'hatchback', label: 'Hatchback' },
                    { id: 'sedan', label: 'Executive Sedan' },
                    { id: 'suv', label: 'Premium SUV' }
                  ].map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setVehicleType(v.id as any)}
                      className={`p-2.5 rounded-xl text-xs font-semibold text-center border transition-all cursor-pointer ${
                        vehicleType === v.id
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/60 shadow-md shadow-cyan-500/10'
                          : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Package Selection */}
              <div className="space-y-2.5">
                <label className="text-xs font-semibold uppercase font-mono-code text-slate-300">
                  2. Select Service Package:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'periodic', name: 'Periodic General Service', desc: 'Engine oil, filters & 30-pt check' },
                    { id: 'diagnostics', name: 'Comprehensive Diagnostics', desc: 'OBD scanning & electrical tests' },
                    { id: 'brake', name: 'Brake & Suspension Overhaul', desc: 'Pads, calipers & alignment' },
                    { id: 'fleet', name: 'Commercial Fleet Care', desc: 'Full preventive audit & log' }
                  ].map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setServicePackage(pkg.id as any)}
                      className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                        servicePackage === pkg.id
                          ? 'bg-blue-500/20 text-blue-200 border-blue-500/60 shadow-md shadow-blue-500/10'
                          : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <p className="text-xs font-bold text-white">{pkg.name}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{pkg.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Parts Quality Toggle */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">OEM / Verified Genuine Components</p>
                  <p className="text-[11px] text-slate-400">Enforces warranty and certified parts provenance</p>
                </div>
                <button
                  onClick={() => setIsGenuineParts(!isGenuineParts)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isGenuineParts
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {isGenuineParts ? 'OEM Genuine Active' : 'Standard Aftermarket'}
                </button>
              </div>

            </div>

            {/* Calculated Breakdown Display */}
            <div className="lg:col-span-6 bg-slate-950 p-6 sm:p-7 rounded-3xl border border-cyan-500/30 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono-code uppercase text-slate-400">Real-Time Venture Model Output</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Fair Price Engine
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-300">Estimated Fair Consumer Quote:</span>
                  <span className="text-3xl font-extrabold text-white font-mono-code">
                    ₹{estimatedTotal.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20">
                    <p className="text-[10px] uppercase font-mono-code text-emerald-400">Customer Savings vs Unregulated Shops</p>
                    <p className="text-lg font-bold text-emerald-300 font-mono-code mt-0.5">
                      ~₹{estimatedSavings.toLocaleString('en-IN')} (22%)
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/20">
                    <p className="text-[10px] uppercase font-mono-code text-blue-400">Partner Garage Fair Profit</p>
                    <p className="text-lg font-bold text-blue-300 font-mono-code mt-0.5">
                      ₹{partnerGarageMargin.toLocaleString('en-IN')} (35%)
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1.5 text-slate-300">
                  <p className="font-semibold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    Platform Benefits Included:
                  </p>
                  <ul className="text-[11px] text-slate-400 space-y-1 pl-5 list-disc">
                    <li>Digitized Vehicle Service Ledger saved to cloud history</li>
                    <li>6-Month / 5,000 km Service Assurance Guarantee</li>
                    <li>Direct live progress updates during technician servicing</li>
                  </ul>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 text-center italic">
                * Simulated operational metrics modeled for Ashwin's automobile venture feasibility study.
              </p>
            </div>

          </div>
        </div>

        {/* Strategic Roadmap */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-white font-heading">
              Execution Roadmap & Milestones
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Clear managerial progression from BCA student market research to enterprise rollout
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {AUTOMOBILE_VENTURE.roadmapStages.map((stage, idx) => (
              <div 
                key={idx}
                className={`p-5 rounded-2xl border transition-all ${
                  stage.status === 'in-progress'
                    ? 'bg-gradient-to-b from-cyan-950/40 to-slate-900/90 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/60 border-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono-code font-bold text-cyan-400">{stage.phase}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    stage.status === 'in-progress' 
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {stage.timeline}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white mb-2">{stage.title}</h4>

                <ul className="space-y-1.5 text-xs text-slate-400 font-light">
                  {stage.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-1.5">
                      <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
