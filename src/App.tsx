import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { AutomobileVentureShowcase } from './components/AutomobileVentureShowcase';
import { StrengthsAndSkills } from './components/StrengthsAndSkills';
import { Projects } from './components/Projects';
import { HobbiesAndSports } from './components/HobbiesAndSports';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';

export default function App() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleCopyText = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedLabel(label);
        setToastMessage(`Copied ${label} (${text}) to clipboard!`);
        setTimeout(() => setCopiedLabel(null), 2500);
      }).catch(() => {
        setToastMessage(`Selected: ${text}`);
      });
    } else {
      setToastMessage(`Contact: ${text}`);
    }
  };

  const handleShowToast = (msg: string) => {
    setToastMessage(msg);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Navigation Header */}
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <Hero 
          onCopyText={handleCopyText} 
          copiedLabel={copiedLabel}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />
        
        <About />

        <AutomobileVentureShowcase />

        <StrengthsAndSkills />

        <Projects />

        <HobbiesAndSports />

        <ContactSection 
          onCopyText={handleCopyText}
          copiedLabel={copiedLabel}
          onShowToast={handleShowToast}
        />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Printable & Interactive Digital Resume Modal */}
      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />

      {/* Interactive Toast Notifications */}
      <Toast 
        message={toastMessage} 
        onClose={() => setToastMessage(null)} 
      />

    </div>
  );
}
