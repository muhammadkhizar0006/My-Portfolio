import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FileText, Linkedin, Mail, ArrowUpRight, ShieldCheck, TrendingUp, Sparkles, Building2, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section className="relative min-h-[80vh] pt-12 sm:pt-16 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-3xl mx-auto space-y-8">
          
          {/* Minimalist Top Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 liquid-glass-pill text-xs text-neutral-200"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
            <span className="font-mono tracking-wider uppercase text-[11px] font-bold text-white">Queen’s Commerce ’30</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-300 font-medium">Smith School of Business</span>
          </motion.div>

          {/* Name & Title */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-none drop-shadow-md">
              {personal.name}
            </h1>
            
            <p className="text-base sm:text-xl font-medium tracking-tight text-neutral-300">
              {personal.title}
            </p>
          </motion.div>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light"
          >
            {personal.bio}
          </motion.p>

          {/* Action CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <button
              onClick={onOpenResume}
              className="px-6 py-2.5 liquid-glass-btn-primary flex items-center gap-2 text-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </button>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 liquid-glass-btn-secondary flex items-center gap-2 text-xs"
            >
              <Linkedin className="w-3.5 h-3.5 text-neutral-300" />
              <span>LinkedIn</span>
            </a>

            <a
              href="#contact"
              className="px-6 py-2.5 liquid-glass-btn-secondary flex items-center gap-2 text-xs"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </motion.div>

          {/* Minimalist Overview Cards (4 Grid) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-8 border-t border-white/10"
          >
            <div className="p-4 liquid-glass-card text-left">
              <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold tracking-wider block mb-1">ACADEMIC</span>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">Queen’s Commerce ’30</h3>
              <p className="text-[11px] sm:text-xs text-neutral-300 mt-0.5 font-light">Smith School of Business</p>
            </div>

            <div className="p-4 liquid-glass-card text-left">
              <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold tracking-wider block mb-1">VENTURE</span>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">Founder & CEO @ VYRONEX</h3>
              <p className="text-[11px] sm:text-xs text-neutral-300 mt-0.5 font-light">Digital Experience Venture</p>
            </div>

            <div className="p-4 liquid-glass-card text-left">
              <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold tracking-wider block mb-1">FOCUS</span>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">Finance & Investment</h3>
              <p className="text-[11px] sm:text-xs text-neutral-300 mt-0.5 font-light">Valuation & Corporate Advisory</p>
            </div>

            <div className="p-4 liquid-glass-card text-left">
              <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold tracking-wider block mb-1">DISTINCTION</span>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">97% Grade 12 Avg</h3>
              <p className="text-[11px] sm:text-xs text-neutral-300 mt-0.5 font-light">Calculus & AI Innovation</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
