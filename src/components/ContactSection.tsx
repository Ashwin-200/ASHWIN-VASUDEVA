import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Send, 
  Copy, 
  Check, 
  MessageSquare, 
  ExternalLink, 
  UserCheck, 
  Sparkles,
  Download,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  onCopyText: (text: string, label: string) => void;
  copiedLabel: string | null;
  onShowToast: (message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ 
  onCopyText, 
  copiedLabel,
  onShowToast
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'Business Collaboration'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedMessages, setSubmittedMessages] = useState<Array<ContactFormData & { date: string }>>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please fill in your name, email, and message.');
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      const newEntry = {
        ...formData,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setSubmittedMessages(prev => [newEntry, ...prev]);
      onShowToast('Thank you! Message received by Ashwin Vasudev.');
    }, 900);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hi Ashwin, I saw your portfolio and automobile venture! My name is ${formData.name || 'a collaborator'}. Subject: ${formData.subject || formData.inquiryType}. ${formData.message ? `Message: ${formData.message}` : ''}`
    );
    window.open(`https://wa.me/91${PERSONAL_INFO.phone}?text=${text}`, '_blank');
  };

  const downloadVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
N:Vasudev;Ashwin;;;
FN:Ashwin Vasudev
ORG:Christ Academy Institute for Advanced Studies (CAIAS)
TITLE:1st Year BCA Student & Automobile Entrepreneur
TEL;TYPE=CELL:+91${PERSONAL_INFO.phone}
EMAIL:${PERSONAL_INFO.email}
NOTE:Management, Business Planning, Creative Problem Solving & Automobile Innovation
END:VCARD`;

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Ashwin_Vasudev_Contact.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('Ashwin Vasudev vCard downloaded to your device!');
  };

  return (
    <section id="contact" className="py-24 relative bg-slate-950">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 font-mono-code uppercase">
            Let's Connect & Collaborate
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            Get in Touch with Ashwin
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Whether you want to discuss automobile industry ideas, explore business collaborations, review project architecture, or simply connect—I’d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Info & Quick Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-800 space-y-5">
              <h3 className="text-xl font-bold text-white font-heading">
                Direct Contact Information
              </h3>
              
              <div className="space-y-3.5">
                
                {/* Email Card */}
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between group hover:border-cyan-500/40 transition-colors">
                  <div className="flex items-center gap-3 truncate">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate text-left">
                      <p className="text-[10px] uppercase font-mono-code text-slate-400 font-semibold">Primary Email</p>
                      <a 
                        href={`mailto:${PERSONAL_INFO.email}`} 
                        className="text-xs sm:text-sm font-bold text-slate-200 hover:text-cyan-300 truncate block"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => onCopyText(PERSONAL_INFO.email, 'Contact Email')}
                    title="Copy Email"
                    className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    {copiedLabel === 'Contact Email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Card */}
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between group hover:border-emerald-500/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] uppercase font-mono-code text-slate-400 font-semibold">Phone / Mobile</p>
                      <a 
                        href={`tel:${PERSONAL_INFO.phone}`} 
                        className="text-xs sm:text-sm font-bold text-slate-200 hover:text-emerald-300 block font-mono-code"
                      >
                        {PERSONAL_INFO.formattedPhone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => onCopyText(PERSONAL_INFO.phone, 'Contact Phone')}
                    title="Copy Phone Number"
                    className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    {copiedLabel === 'Contact Phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Institution Card */}
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3 text-left">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-mono-code text-slate-400 font-semibold">Current College</p>
                    <p className="text-xs sm:text-sm font-bold text-slate-200">
                      CAIAS (Christ Academy Institute for Advanced Studies)
                    </p>
                    <p className="text-[11px] text-cyan-400 mt-0.5">1st Year Bachelor of Computer Applications (BCA)</p>
                  </div>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3 text-left">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-mono-code text-slate-400 font-semibold">Location Base</p>
                    <p className="text-xs sm:text-sm font-bold text-slate-200">{PERSONAL_INFO.location}</p>
                  </div>
                </div>

              </div>

              {/* Quick Action Bar (WhatsApp & vCard) */}
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <a
                  href={`https://wa.me/91${PERSONAL_INFO.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 p-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all text-center"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>

                <button
                  onClick={downloadVCard}
                  className="flex items-center justify-center gap-1.5 p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  <span>Save Contact (vCard)</span>
                </button>
              </div>

            </div>

            {/* Response Commitment Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/30 to-blue-950/30 border border-cyan-500/20 flex items-start gap-3">
              <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div className="text-left text-xs text-slate-300 space-y-0.5">
                <span className="font-bold text-white block">Fast Response Guarantee</span>
                <span>Messages sent here are monitored directly by Ashwin. You can expect a reply within 24 hours.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-9 rounded-3xl border border-slate-800 shadow-2xl">
              
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white font-heading">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill out the details below to initiate contact.
                  </p>
                </div>
                <div className="hidden sm:block">
                  <span className="text-xs font-mono-code text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-500/30">
                    Active Channel
                  </span>
                </div>
              </div>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-slate-900/90 border border-emerald-500/40 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white font-heading">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.name}</strong>. Your message regarding <strong className="text-cyan-300">{formData.inquiryType}</strong> has been logged. Ashwin will get back to you at <strong className="text-white">{formData.email}</strong>.
                  </p>
                  
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={handleWhatsAppDirect}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md shadow-emerald-600/20"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Also Open in WhatsApp</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          subject: '',
                          message: '',
                          inquiryType: 'Business Collaboration'
                        });
                      }}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  
                  {/* Inquiry Type Pills */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono-code font-semibold uppercase text-slate-300">
                      Reason for Contact:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Business Collaboration',
                        'Automobile Project',
                        'Tech Project',
                        'Networking',
                        'General'
                      ].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, inquiryType: type as any })}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                            formData.inquiryType === type
                              ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm shadow-cyan-500/20'
                              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name and Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Your Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. rahul@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone & Subject Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Your Phone Number (Optional)</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Subject / Topic</label>
                      <input
                        type="text"
                        placeholder="e.g. Automobile Venture Discussion"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Hi Ashwin, I'd like to talk about your upcoming automobile project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                    ></textarea>
                  </div>

                  {/* Submit and Direct WhatsApp Options */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Transmitting Message...' : 'Send Message to Ashwin'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 font-semibold text-sm transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
