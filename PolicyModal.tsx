import { X, ShieldCheck, Mail, CheckCircle2, Lock, Scale, AlertCircle } from 'lucide-react';

export type PolicyType = 'accessibility' | 'privacy' | 'terms' | 'disclaimer';

interface PolicyModalProps {
  isOpen: boolean;
  initialPolicy?: PolicyType;
  onClose: () => void;
  activePolicy: PolicyType;
  setActivePolicy: (policy: PolicyType) => void;
}

export default function PolicyModal({
  isOpen,
  onClose,
  activePolicy,
  setActivePolicy,
}: PolicyModalProps) {
  if (!isOpen) return null;

  const policyTabs: { id: PolicyType; label: string; icon: typeof ShieldCheck }[] = [
    { id: 'accessibility', label: 'Accessibility', icon: ShieldCheck },
    { id: 'privacy', label: 'Privacy Policy', icon: Lock },
    { id: 'terms', label: 'Terms of Use', icon: Scale },
    { id: 'disclaimer', label: 'Disclaimer', icon: AlertCircle },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-xl animate-fade-in">
      {/* Modal Backdrop overlay click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl my-8 bg-[#0b0e14] border border-white/20 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden z-10 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 bg-white/[0.03] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/10 border border-white/20 text-white shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Legal & Accessibility Statements
              </h2>
              <p className="text-xs text-neutral-400">
                Muhammad Khizar Portfolio • Queen’s Commerce ’30
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-neutral-400 hover:text-white transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="px-4 sm:px-6 pt-4 pb-2 border-b border-white/10 bg-black/40 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-none">
          {policyTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activePolicy === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActivePolicy(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
                  isActive
                    ? 'liquid-glass-btn-primary text-white shadow-lg'
                    : 'liquid-glass-card text-neutral-400 hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Policy Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-neutral-200 text-xs sm:text-sm leading-relaxed font-light">
          
          {/* ACCESSIBILITY STATEMENT */}
          {activePolicy === 'accessibility' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold px-3 py-1 rounded-full liquid-glass-pill inline-block mb-2">
                  Official Statement
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Accessibility Statement
                </h3>
              </div>

              <p className="text-neutral-200 leading-relaxed">
                Muhammad Khizar is committed to making this website accessible and easy to use for all visitors.
              </p>

              <div className="liquid-glass-card p-5 rounded-2xl space-y-3">
                <h4 className="text-xs font-mono uppercase text-neutral-300 font-semibold tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Accessibility Standards & Best Practices</span>
                </h4>
                <p className="text-xs text-neutral-300">
                  We aim to follow accessibility best practices, including:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {[
                    'Clear and readable text',
                    'Proper heading structure',
                    'Keyboard-friendly navigation',
                    'Responsive design across devices',
                    'Sufficient color contrast',
                    'Descriptive links and buttons',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-neutral-200 bg-black/40 p-2.5 rounded-xl border border-white/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="liquid-glass-panel p-5 rounded-2xl space-y-3">
                <h4 className="text-xs font-mono uppercase text-neutral-300 font-semibold tracking-wider">
                  Feedback & Assistance
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  If you experience any difficulty accessing content on this website or have suggestions for improvement, please contact:
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <a
                    href="mailto:mhmd.khizar.hussain@gmail.com"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl liquid-glass-btn-secondary text-xs font-mono text-white font-semibold transition-all hover:border-white/40"
                  >
                    <Mail className="w-3.5 h-3.5 text-emerald-400" />
                    <span>mhmd.khizar.hussain@gmail.com</span>
                  </a>
                </div>
                <p className="text-[11px] text-neutral-400 font-light pt-1">
                  We will review accessibility feedback and make reasonable improvements where possible.
                </p>
              </div>
            </div>
          )}

          {/* PRIVACY POLICY */}
          {activePolicy === 'privacy' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono uppercase text-neutral-300 font-semibold px-3 py-1 rounded-full liquid-glass-pill inline-block mb-2">
                  Privacy Policy
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Privacy Policy
                </h3>
              </div>

              <p className="text-neutral-200 leading-relaxed">
                Muhammad Khizar respects your privacy. This website is a personal portfolio showcasing academic achievements at Queen’s University (Smith Commerce), leadership roles, and entrepreneurial ventures.
              </p>

              <div className="space-y-4">
                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    1. Information Collection & Usage
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    When you submit direct messages via the contact form or initiate email communications, your name, email address, and message content are utilized strictly to respond to your inquiries, networking requests, or collaboration proposals.
                  </p>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    2. Data Sharing & Monetization
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Your personal information is never sold, rented, leased, or shared with third parties for commercial marketing purposes.
                  </p>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    3. Tracking & Cookies
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    This website operates cleanly without invasive tracking cookies, persistent surveillance scripts, or advertising telemetry.
                  </p>
                </div>

                <div className="liquid-glass-panel p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    4. Privacy Inquiries
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    For questions regarding data handling, please contact{' '}
                    <a href="mailto:mhmd.khizar.hussain@gmail.com" className="text-white underline hover:text-emerald-400 font-mono">
                      mhmd.khizar.hussain@gmail.com
                    </a>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TERMS OF USE */}
          {activePolicy === 'terms' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono uppercase text-neutral-300 font-semibold px-3 py-1 rounded-full liquid-glass-pill inline-block mb-2">
                  Terms of Service
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Terms of Use
                </h3>
              </div>

              <p className="text-neutral-200 leading-relaxed">
                Welcome to the personal portfolio website of Muhammad Khizar. By accessing this website, you agree to comply with and be bound by the following terms.
              </p>

              <div className="space-y-4">
                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    1. Acceptable Use
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    This portfolio is made available for prospective employers, academic advisors, professional network contacts, and venture collaborators. You agree to use the site solely for lawful, professional purposes.
                  </p>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    2. Intellectual Property
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    All original materials on this site—including text, graphics, logos, venture branding (VYRONEX), and custom interface code—are protected by intellectual property laws. Reproduction without prior written consent is strictly prohibited.
                  </p>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    3. External Links
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Links to external services (e.g. LinkedIn, VYRONEX official site) are provided for convenience. Muhammad Khizar does not guarantee external site performance or compliance.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* DISCLAIMER */}
          {activePolicy === 'disclaimer' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono uppercase text-neutral-300 font-semibold px-3 py-1 rounded-full liquid-glass-pill inline-block mb-2">
                  General Disclaimer
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Disclaimer
                </h3>
              </div>

              <p className="text-neutral-200 leading-relaxed">
                The content provided on this website is for general informational, academic, and professional presentation purposes regarding Muhammad Khizar.
              </p>

              <div className="space-y-4">
                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    1. Information Accuracy
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    While information regarding academic status at Queen’s University (Smith Commerce ’30), honors, and leadership roles is kept accurate, content is provided "as is" without implied guarantees of immediate updates.
                  </p>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    2. Professional Affiliations
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    References to Queen's University, Smith School of Business, or external institutions represent academic enrollment and independent extracurricular achievements.
                  </p>
                </div>

                <div className="liquid-glass-panel p-5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    3. Contact
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Inquiries regarding this disclaimer can be addressed directly to{' '}
                    <a href="mailto:mhmd.khizar.hussain@gmail.com" className="text-white underline font-mono">
                      mhmd.khizar.hussain@gmail.com
                    </a>.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-black/50 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 text-[11px] font-mono text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>Last Updated: August 2026</span>
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl liquid-glass-btn-secondary text-xs font-semibold text-white transition-all"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
}
