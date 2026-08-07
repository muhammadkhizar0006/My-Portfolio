import { PORTFOLIO_DATA } from '../data/portfolioData';
import { X, Printer, Download, Mail, Linkedin, Globe, MapPin, Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { personal, experiences, education, skillCategories, honors, languages } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const text = `
MUHAMMAD KHIZAR
${personal.email} | ${personal.schoolEmail} | ${personal.linkedin}

EDUCATION
Queen's University — Smith School of Business (Kingston, ON)
Bachelor of Commerce (Honours) — Class of 2030
Summit International School (2022 - 2026)
High School Diploma — Graduated with Honors | Grade 12 Avg: 97% | Cumulative: 91%

EXPERIENCE & LEADERSHIP
VYRONEX — Co-Founder & CEO (May 2026 - Present)
- Founded web design venture creating modern digital experiences.
- Managed operations, financial decisions, pricing strategies, and client development.

Socrates Club Tutor & Academic Mentor (2024 - 2026)
- Led 50+ tutoring sessions in mathematics & calculus (80+ hours).

Entrepreneurship Booth Team Leader (2025)
- Led team of 5, engaged 200+ visitors, collected 30 business ideas.

Computer Science Club Member (2024 - 2026)
- Applied Python & AI applications to business and financial calculations.

SKILLS & INTERESTS
Finance: Financial Analysis, Valuation, Market Research, Excel
Business: Entrepreneurship, Strategy, Leadership, Business Development
Technology: Python, Web Development, AI Tools
Languages: English (Native), Arabic (Professional)
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-xl animate-fade-in">
      
      {/* Modal Backdrop overlay click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl my-8 bg-[#0a0d14] border border-white/20 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden z-10 flex flex-col max-h-[90vh]">
        
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 bg-white/[0.03] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-bold text-sm">
              MK
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Muhammad Khizar — Official Resume
              </h2>
              <p className="text-xs text-neutral-400">
                Queen’s Commerce '30 | Investment Banking & Entrepreneurship Candidate
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-300 flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md shadow-white/10"
            >
              <Printer className="w-3.5 h-3.5 text-black" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content (Classic IB Format Styling) */}
        <div className="p-6 sm:p-10 overflow-y-auto text-neutral-200 font-sans space-y-6 text-sm leading-normal">
          
          {/* Header */}
          <div className="text-center border-b border-neutral-700/60 pb-5 space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-white uppercase">
              MUHAMMAD KHIZAR
            </h1>
            <p className="text-xs font-mono text-neutral-300 flex flex-wrap justify-center gap-3">
              <span>{personal.email}</span>
              <span>•</span>
              <span>{personal.schoolEmail}</span>
              <span>•</span>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={personal.vyronexUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
                vyronex.co
              </a>
            </p>
          </div>

          {/* Education Section */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-300 border-b border-neutral-700/60 pb-1">
              EDUCATION
            </h2>

            {education.map((edu) => (
              <div key={edu.id} className="space-y-1">
                <div className="flex justify-between font-bold text-white text-sm">
                  <span>{edu.institution}</span>
                  <span className="font-mono text-xs">{edu.period}</span>
                </div>
                <div className="flex justify-between text-xs italic text-neutral-300">
                  <span>{edu.degree}</span>
                  <span>{edu.location}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-neutral-300 space-y-0.5 pt-1">
                  {edu.highlights.map((hl, idx) => (
                    <li key={idx}>{hl}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Experience Section */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-300 border-b border-neutral-700/60 pb-1">
              WORK & VENTURE EXPERIENCE
            </h2>

            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between font-bold text-white text-sm">
                  <span>{exp.organization} — <span className="italic font-normal text-neutral-300">{exp.role}</span></span>
                  <span className="font-mono text-xs">{exp.period}</span>
                </div>
                <p className="text-xs text-neutral-300">{exp.description}</p>
                {exp.responsibilities && (
                  <ul className="list-disc list-inside text-xs text-neutral-300 space-y-0.5 pt-1">
                    {exp.responsibilities.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                )}
                {exp.achievements && (
                  <ul className="list-disc list-inside text-xs text-neutral-300 space-y-0.5 pt-1">
                    {exp.achievements.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Honors Section */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-300 border-b border-neutral-700/60 pb-1">
              HONORS & RECOGNITION
            </h2>
            <ul className="list-disc list-inside text-xs text-neutral-300 space-y-1">
              {honors.map((h) => (
                <li key={h.id}>
                  <strong className="text-white">{h.title}</strong> — {h.description}
                </li>
              ))}
            </ul>
          </div>

          {/* Skills & Languages Section */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-300 border-b border-neutral-700/60 pb-1">
              SKILLS & INTERESTS
            </h2>
            <div className="text-xs space-y-1.5 text-neutral-300">
              <p><strong className="text-white">Finance & Valuation:</strong> Financial Analysis, Valuation (DCF & Multiples), Market Research, Financial Modeling in Excel</p>
              <p><strong className="text-white">Business & Leadership:</strong> Entrepreneurship, Strategic Planning, Business Development, Mentorship</p>
              <p><strong className="text-white">Technical:</strong> Python, Web Development, Generative AI Tools</p>
              <p><strong className="text-white">Languages:</strong> English (Native/Bilingual), Arabic (Professional Working Proficiency)</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
