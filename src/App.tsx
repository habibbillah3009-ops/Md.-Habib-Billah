/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  User, 
  Briefcase, 
  GraduationCap, 
  Wrench, 
  Info,
  Printer,
  ExternalLink,
  Send,
  CheckCircle2,
  Github,
  Facebook
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Section = ({ title, icon: Icon, children, id, className = "" }: { title: string, icon: any, children: React.ReactNode, id?: string, className?: string }) => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    id={id}
    className={`mb-16 scroll-mt-24 ${className}`}
  >
    <div className="flex items-center gap-3 mb-8 border-b border-zinc-200 pb-3">
      <div className="p-2.5 bg-zinc-900 rounded-xl">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <h2 className="text-2xl font-black tracking-tight text-zinc-900 uppercase italic">{title}</h2>
    </div>
    <div className="space-y-6">
      {children}
    </div>
  </motion.section>
);

const SkillBadge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-4 py-2 bg-white text-zinc-800 rounded-lg text-sm font-bold border border-zinc-200 shadow-sm hover:shadow-md transition-shadow cursor-default">
    {children}
  </span>
);

const EducationItem = ({ degree, major, institution, year, result, board }: any) => (
  <div className="relative pl-8 border-l-2 border-zinc-200 pb-10 last:pb-0">
    <div className="absolute -left-[11px] top-0 w-5 h-5 bg-zinc-900 border-4 border-white rounded-full shadow-sm" />
    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
      <h3 className="font-black text-xl text-zinc-900 tracking-tight">{degree}</h3>
      <span className="text-xs font-black text-white bg-zinc-900 px-3 py-1 rounded-full uppercase tracking-wider mt-2 md:mt-0">{year}</span>
    </div>
    <p className="text-zinc-800 font-bold text-lg mb-1">{major ? `Major: ${major}` : ''}</p>
    <p className="text-zinc-600 font-medium">{institution}</p>
    <div className="mt-3 flex flex-wrap gap-6 text-sm">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-emerald-500 rounded-full" />
        <span className="text-zinc-500"><span className="font-bold text-zinc-900">Result:</span> {result}</span>
      </div>
      {board && (
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full" />
          <span className="text-zinc-500"><span className="font-bold text-zinc-900">Board:</span> {board}</span>
        </div>
      )}
    </div>
  </div>
);

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handlePrint = () => {
    window.print();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('sent'), 1500);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-zinc-900 selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-zinc-200 print:hidden">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-black tracking-tighter text-2xl italic"
          >
            HABIBULLAH<span className="text-zinc-400">.</span>
          </motion.span>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-zinc-500">
              <a href="#summary" className="hover:text-zinc-900 transition-colors">About</a>
              <a href="#skills" className="hover:text-zinc-900 transition-colors">Skills</a>
              <a href="#education" className="hover:text-zinc-900 transition-colors">Education</a>
              <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
            </div>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 transition-all active:scale-95 text-sm font-black uppercase tracking-widest shadow-lg shadow-zinc-200"
            >
              <Printer className="w-4 h-4" />
              Print CV
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16 md:py-28">
        {/* Hero Header */}
        <header className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-block px-4 py-1.5 bg-zinc-100 text-zinc-600 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6">
                  Available for Opportunities
                </div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] uppercase italic">
                  Mohammad<br />Habibullah
                </h1>
                <p className="text-2xl text-zinc-500 font-medium mb-12 max-w-xl leading-relaxed">
                  Management Graduate specializing in Business Studies & Practical Accounting.
                </p>
                
                <div className="flex flex-wrap gap-y-6 gap-x-10 text-sm font-bold text-zinc-400">
                  <a href="tel:01724241110" className="flex items-center gap-3 hover:text-zinc-900 transition-colors group">
                    <div className="p-2 bg-zinc-50 rounded-lg group-hover:bg-zinc-100 transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    01724241110
                  </a>
                  <a href="mailto:habibpilla868@gmail.com" className="flex items-center gap-3 hover:text-zinc-900 transition-colors group">
                    <div className="p-2 bg-zinc-50 rounded-lg group-hover:bg-zinc-100 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    habibpilla868@gmail.com
                  </a>
                  <div className="flex items-center gap-3 group">
                    <div className="p-2 bg-zinc-50 rounded-lg">
                      <MapPin className="w-4 h-4" />
                    </div>
                    Satkhira, Bangladesh
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="lg:col-span-4 hidden lg:block">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="aspect-square bg-zinc-100 rounded-[3rem] rotate-3 flex items-center justify-center border-2 border-zinc-200 overflow-hidden relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-500/10 to-transparent" />
                <User className="w-32 h-32 text-zinc-300 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 shadow-xl">
                  <p className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Status</p>
                  <p className="text-sm font-bold text-zinc-900">Seeking Entry-Level Role</p>
                </div>
              </motion.div>
            </div>
          </div>
        </header>

        {/* Summary */}
        <Section title="Professional Summary" icon={User} id="summary">
          <p className="text-2xl leading-relaxed text-zinc-700 font-medium">
            Motivated and detail-oriented Management graduate with a strong foundation in <span className="text-zinc-900 font-black">Business Studies</span> and <span className="text-zinc-900 font-black">Practical Accounting</span>. 
            Proficient in digital tools including MS Office suite, basic multimedia editing, and AI productivity tools. 
            Eager to leverage academic knowledge and technical skills in an entry-level corporate role to drive organizational success and build a professional career.
          </p>
        </Section>

        {/* Skills */}
        <Section title="Skills & Competencies" icon={Wrench} id="skills">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <h3 className="font-black text-xs uppercase tracking-[0.3em] text-zinc-400">Core Knowledge</h3>
              <div className="flex flex-wrap gap-3">
                <SkillBadge>Business Management</SkillBadge>
                <SkillBadge>Practical Accounting</SkillBadge>
                <SkillBadge>Business Studies</SkillBadge>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="font-black text-xs uppercase tracking-[0.3em] text-zinc-400">Technical / IT</h3>
              <div className="flex flex-wrap gap-3">
                <SkillBadge>MS Word</SkillBadge>
                <SkillBadge>MS Excel</SkillBadge>
                <SkillBadge>MS PowerPoint</SkillBadge>
                <SkillBadge>Adobe Photoshop</SkillBadge>
                <SkillBadge>Adobe Premiere Pro</SkillBadge>
                <SkillBadge>AI Productivity Tools</SkillBadge>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="font-black text-xs uppercase tracking-[0.3em] text-zinc-400">Soft Skills</h3>
              <div className="flex flex-wrap gap-3">
                <SkillBadge>Quick Learner</SkillBadge>
                <SkillBadge>Adaptability</SkillBadge>
                <SkillBadge>Team Collaboration</SkillBadge>
                <SkillBadge>Problem Solving</SkillBadge>
              </div>
            </div>
          </div>
        </Section>

        {/* Education */}
        <Section title="Education" icon={GraduationCap} id="education">
          <div className="mt-4 max-w-3xl">
            <EducationItem 
              degree="Bachelor of Business Administration (BBA)"
              major="Management"
              institution="Khan Bahadur Ahsanullah College, Satkhira (National University)"
              year="2024 (Exam 2025)"
              result="CGPA: 2.80 / 4.00"
            />
            <EducationItem 
              degree="Higher Secondary Certificate (HSC)"
              major="Business Studies"
              institution="Khan Bahadur Ahsanullah College, Satkhira"
              year="2019"
              result="GPA: 3.83 / 5.00"
              board="Jessore"
            />
            <EducationItem 
              degree="Secondary School Certificate (SSC)"
              major="Business Studies"
              institution="Parulia S.S. Secondary School, Satkhira"
              year="2017"
              result="GPA: 3.95 / 5.00"
              board="Jessore"
            />
          </div>
        </Section>

        {/* Personal Details */}
        <Section title="Personal Information" icon={Info} id="personal" className="bg-white p-10 rounded-[2.5rem] border border-zinc-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-16">
            {[
              { label: "Father's Name", value: "Mohammad Abdul Aziz Sardar" },
              { label: "Mother's Name", value: "Rebeka Begum" },
              { label: "Date of Birth", value: "20 July 2001" },
              { label: "Nationality", value: "Bangladeshi" },
              { label: "Religion", value: "Islam" },
              { label: "Blood Group", value: "B+ (B Positive)", highlight: true },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{item.label}</span>
                <span className={`text-lg font-bold ${item.highlight ? 'text-red-600' : 'text-zinc-900'}`}>{item.value}</span>
              </div>
            ))}
            <div className="md:col-span-2 flex flex-col gap-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Permanent Address</span>
              <span className="text-lg font-bold">Village: Dhopadanga, Post: Sakhipur, Union: Sakhipur, Upazila: Debhata, District: Satkhira.</span>
            </div>
          </div>
        </Section>

        {/* Contact Form */}
        <Section title="Get In Touch" icon={Mail} id="contact">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <p className="text-xl text-zinc-500 font-medium">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-100 rounded-2xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-zinc-900" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-zinc-400">Email Me</p>
                    <p className="font-bold">habibpilla868@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-100 rounded-2xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-zinc-900" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-zinc-400">Call Me</p>
                    <p className="font-bold">01724241110</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-zinc-900 text-white rounded-2xl flex items-center justify-center hover:bg-zinc-800 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 bg-zinc-100 text-zinc-900 rounded-2xl flex items-center justify-center hover:bg-zinc-200 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Name</label>
                  <input required type="text" className="w-full px-6 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Email</label>
                  <input required type="email" className="w-full px-6 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" placeholder="your@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-zinc-400">Message</label>
                <textarea required rows={4} className="w-full px-6 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all resize-none" placeholder="How can I help you?"></textarea>
              </div>
              <button 
                disabled={formStatus !== 'idle'}
                type="submit" 
                className="w-full py-5 bg-zinc-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-zinc-800 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {formStatus === 'idle' && <><Send className="w-4 h-4" /> Send Message</>}
                {formStatus === 'sending' && "Sending..."}
                {formStatus === 'sent' && <><CheckCircle2 className="w-4 h-4" /> Message Sent!</>}
              </button>
            </form>
          </div>
        </Section>

        {/* Footer */}
        <footer className="mt-40 pt-12 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-8 print:hidden">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-black tracking-tighter text-xl italic">HABIBULLAH<span className="text-zinc-300">.</span></span>
            <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">© {new Date().getFullYear()} All Rights Reserved</p>
          </div>
          <div className="flex gap-8 text-xs font-black uppercase tracking-widest text-zinc-400">
            <a href="#summary" className="hover:text-zinc-900 transition-colors">About</a>
            <a href="#skills" className="hover:text-zinc-900 transition-colors">Skills</a>
            <a href="#education" className="hover:text-zinc-900 transition-colors">Education</a>
            <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
          </div>
        </footer>
      </main>

      {/* Print-only Layout Overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          @page { margin: 1.5cm; }
          body { background: white; font-size: 10pt; }
          .print\\:hidden { display: none !important; }
          main { padding: 0 !important; max-width: 100% !important; }
          section { margin-bottom: 1cm !important; page-break-inside: avoid; }
          h1 { font-size: 28pt !important; margin-bottom: 0.5cm !important; }
          h2 { font-size: 14pt !important; margin-bottom: 0.3cm !important; }
          .text-2xl { font-size: 11pt !important; }
          .text-lg { font-size: 10pt !important; }
          .mb-32 { margin-bottom: 1cm !important; }
          .mb-16 { margin-bottom: 0.8cm !important; }
          .p-10 { padding: 0 !important; border: none !important; box-shadow: none !important; }
          .rounded-\\[2\\.5rem\\] { border-radius: 0 !important; }
        }
      `}} />
    </div>
  );
}
