import { PORTFOLIO_DATA } from '../data/portfolioData';
import { LineChart, BarChart3, Search, Users, Briefcase, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutSection() {
  const { personal } = PORTFOLIO_DATA;

  const focusIcons = [
    { name: "Financial analysis", icon: LineChart, detail: "Three-statement financial analysis, earnings quality assessment, and operational forecasting." },
    { name: "Valuation", icon: BarChart3, detail: "Discounted Cash Flow (DCF), Comparable Companies, and M&A transaction multiples." },
    { name: "Market research", icon: Search, detail: "Macroeconomic research, competitive moat analysis, and strategic positioning frameworks." },
    { name: "Leadership", icon: Users, detail: "Team coordination, academic mentorship, project management, and execution." },
    { name: "Business development", icon: Briefcase, detail: "Client acquisition, value proposition architecture, and revenue strategy." },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            About & Strategic Focus
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Personal Profile & Vision
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Biography Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl liquid-glass-panel flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-300 font-bold">
                  QUEEN’S COMMERCE '30
                </span>
              </div>

              <p className="text-base text-neutral-200 leading-relaxed font-normal">
                {personal.aboutDetailed}
              </p>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Positioned at the intersection of quantitative financial rigor and tech-enabled enterprise, Muhammad is preparing for high-impact roles in investment banking, financial advisory, and strategic venture growth during his time at Smith School of Business.
              </p>
            </div>

            {/* Queen's & Vyronex Quick Tag Badges */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl liquid-glass-card">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold block mb-0.5">Academic Path</span>
                <span className="text-xs font-bold text-white block">Smith School of Business</span>
                <span className="text-[11px] text-neutral-300">Bachelor of Commerce (Honours)</span>
              </div>

              <div className="p-3.5 rounded-xl liquid-glass-card">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold block mb-0.5">Active Venture</span>
                <span className="text-xs font-bold text-white block">VYRONEX</span>
                <span className="text-[11px] text-neutral-300">Founder & CEO</span>
              </div>
            </div>
          </motion.div>

          {/* Developing Skills Column */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl liquid-glass-panel flex flex-col justify-between space-y-6"
          >
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <h3 className="text-sm font-bold text-white tracking-tight">
                  Core Focus Areas
                </h3>
                <span className="text-[10px] font-mono uppercase text-neutral-300">
                  Active Competencies
                </span>
              </div>

              <div className="space-y-2.5">
                {focusIcons.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={item.name}
                      className="p-3 rounded-xl liquid-glass-card flex items-center gap-3"
                    >
                      <div className="p-1.5 rounded-lg bg-white/10 border border-white/20 text-white shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-semibold text-white">
                          {item.name}
                        </h4>
                        <p className="text-[10px] text-neutral-300 leading-snug truncate">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-300">
              <span>Investment Banking Analyst Track</span>
              <a href="#skills" className="text-white hover:text-neutral-200 font-medium flex items-center gap-1 transition-colors">
                <span>View Skills</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
