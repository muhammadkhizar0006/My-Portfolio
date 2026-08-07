import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Mail, Linkedin, FileText, Copy, Check, Send, Sparkles, ExternalLink, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PolicyType } from './PolicyModal';

interface ContactSectionProps {
  onOpenResume: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

export default function ContactSection({ onOpenResume, onOpenPolicy }: ContactSectionProps) {
  const { personal } = PORTFOLIO_DATA;
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Investment Banking & Networking',
    message: ''
  });

  const [sentMailtoUrl, setSentMailtoUrl] = useState('');
  const [sentGmailUrl, setSentGmailUrl] = useState('');

  const handleCopyEmail = (emailStr: string) => {
    navigator.clipboard.writeText(emailStr);
    setCopiedEmail(emailStr);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const subjectText = `[Portfolio Inquiry] ${formData.subject} from ${formData.name}`;
    const bodyText = `Hi Muhammad,\n\n${formData.message}\n\n---\nSender Details:\nName: ${formData.name}\nEmail: ${formData.email}`;

    const encodedSubject = encodeURIComponent(subjectText);
    const encodedBody = encodeURIComponent(bodyText);

    // Gmail Web compose link
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${encodeURIComponent(personal.email)}&su=${encodedSubject}&body=${encodedBody}`;
    
    // Standard mailto link
    const mailtoUrl = `mailto:${personal.email}?subject=${encodedSubject}&body=${encodedBody}`;
    
    setSentMailtoUrl(mailtoUrl);
    setSentGmailUrl(gmailComposeUrl);

    // Attempt to open Gmail compose tab directly
    try {
      window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
    } catch {
      window.location.href = gmailComposeUrl;
    }

    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Connect & Collaborate
          </h2>
          <p className="text-xs text-neutral-400 max-w-lg mx-auto mt-2 font-light">
            Open to discussions regarding Queen’s Commerce, Investment Banking recruiting, finance advisory, and VYRONEX business inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Direct Contact Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Primary Personal Email */}
            <div className="p-5 rounded-2xl liquid-glass-panel space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold">Personal Email</span>
                <span className="text-[10px] font-mono text-neutral-200 liquid-glass-pill px-2.5 py-0.5">Active</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <a 
                  href={`mailto:${personal.email}`}
                  className="text-xs font-bold text-white hover:text-neutral-200 transition-colors font-mono truncate"
                >
                  {personal.email}
                </a>
                <button
                  onClick={() => handleCopyEmail(personal.email)}
                  className="p-1.5 rounded-lg liquid-glass-btn-secondary shrink-0 transition-colors"
                  title="Copy Personal Email"
                >
                  {copiedEmail === personal.email ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-white" />}
                </button>
              </div>
            </div>

            {/* School Email */}
            <div className="p-5 rounded-2xl liquid-glass-panel space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold">Queen's University Email</span>
                <span className="text-[10px] font-mono text-neutral-200 liquid-glass-pill px-2.5 py-0.5">Smith Commerce</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <a 
                  href={`mailto:${personal.schoolEmail}`}
                  className="text-xs font-bold text-white hover:text-neutral-200 transition-colors font-mono truncate"
                >
                  {personal.schoolEmail}
                </a>
                <button
                  onClick={() => handleCopyEmail(personal.schoolEmail)}
                  className="p-1.5 rounded-lg liquid-glass-btn-secondary shrink-0 transition-colors"
                  title="Copy School Email"
                >
                  {copiedEmail === personal.schoolEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-white" />}
                </button>
              </div>
            </div>

            {/* Social & Resume Links */}
            <div className="p-5 rounded-2xl liquid-glass-panel space-y-3">
              <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold block">
                Professional Channels
              </span>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl liquid-glass-card text-white font-semibold text-xs flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5 text-neutral-300" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                </a>

                <button
                  onClick={onOpenResume}
                  className="p-3 rounded-xl liquid-glass-card text-white font-semibold text-xs flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-neutral-300" />
                    <span>Resume PDF</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                </button>
              </div>

              <a
                href={personal.vyronexUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl liquid-glass-card text-neutral-200 font-semibold text-xs flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span>VYRONEX Venture — www.vyronex.co</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-300" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 p-6 rounded-2xl liquid-glass-panel"
          >
            <h3 className="text-base font-bold text-white tracking-tight mb-4">
              Send a Direct Message
            </h3>

            {formSubmitted ? (
              <div className="p-6 rounded-xl bg-neutral-900/90 border border-neutral-800 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Gmail Compose Prepared</h4>
                  <p className="text-xs text-neutral-400 mt-1 max-w-md mx-auto">
                    Your message draft to <span className="font-mono text-white">{personal.email}</span> is ready in Gmail. Click below if Gmail didn't launch automatically.
                  </p>
                </div>

                <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800 text-left font-mono text-[11px] text-neutral-300 space-y-1">
                  <div className="text-neutral-500 font-semibold">Message Summary:</div>
                  <div><span className="text-neutral-400">To:</span> {personal.email}</div>
                  <div><span className="text-neutral-400">From:</span> {formData.name} ({formData.email})</div>
                  <div><span className="text-neutral-400">Topic:</span> {formData.subject}</div>
                  <div className="truncate"><span className="text-neutral-400">Body:</span> {formData.message}</div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
                  <a
                    href={sentGmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-red-900/20"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Gmail Web</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>

                  <a
                    href={sentMailtoUrl || `mailto:${personal.email}`}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold text-xs border border-neutral-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Other Mail App</span>
                  </a>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`To: ${personal.email}\nSubject: [Portfolio Inquiry] ${formData.subject}\n\nHi Muhammad,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`);
                      handleCopyEmail(personal.email);
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold text-xs border border-neutral-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{copiedEmail ? 'Copied!' : 'Copy Draft'}</span>
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Investment Banking & Networking', message: '' });
                    }}
                    className="text-neutral-400 hover:text-white text-xs underline transition-colors"
                  >
                    Reset & Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-300 mb-1 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-neutral-400 text-xs focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-300 mb-1 font-medium">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. s.jenkins@firm.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-neutral-400 text-xs focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-300 mb-1 font-medium">
                    Inquiry Topic
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white text-xs focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-all"
                  >
                    <option value="Investment Banking & Networking" className="bg-neutral-900 text-white">Investment Banking & Networking</option>
                    <option value="Queen's Commerce Connection" className="bg-neutral-900 text-white">Queen's Commerce Connection</option>
                    <option value="VYRONEX Web Design Inquiry" className="bg-neutral-900 text-white">VYRONEX Web Design Inquiry</option>
                    <option value="Mentorship & Advisory" className="bg-neutral-900 text-white">Mentorship & Advisory</option>
                    <option value="General Connect" className="bg-neutral-900 text-white">General Connect</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-300 mb-1 font-medium">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-neutral-400 text-xs focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 liquid-glass-btn-primary font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send via Gmail</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-neutral-400 font-mono">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-white font-sans font-semibold text-xs">
              Muhammad Khizar © 2026 • Queen’s Commerce ’30
            </p>
            <p className="text-neutral-400 text-[11px]">
              Smith School of Business at Queen’s University • VYRONEX Founder
            </p>
          </div>

          {/* Legal & Policy Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-neutral-300">
            <button
              onClick={() => onOpenPolicy('accessibility')}
              className="hover:text-white transition-colors underline-offset-4 hover:underline flex items-center gap-1.5 font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Accessibility Statement</span>
            </button>
            <span className="text-neutral-600">•</span>
            <button
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <span className="text-neutral-600">•</span>
            <button
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Terms of Use
            </button>
            <span className="text-neutral-600">•</span>
            <button
              onClick={() => onOpenPolicy('disclaimer')}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Disclaimer
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
