import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function EducationSection() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            Academic Pedigree
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Education
          </h2>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-7 rounded-2xl liquid-glass-panel flex flex-col justify-between space-y-6"
            >
              <div>
                {/* Status Badge & Period */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold liquid-glass-pill text-neutral-200">
                    {edu.status}
                  </span>
                  
                  <span className="text-xs font-mono text-neutral-300 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-neutral-400" />
                    {edu.period}
                  </span>
                </div>

                {/* Degree & Institution */}
                <div className="space-y-1 mb-5">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-white shrink-0" />
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {edu.institution}
                    </h3>
                  </div>
                  
                  <p className="text-xs sm:text-sm font-semibold text-neutral-200 pl-7">
                    {edu.degree}
                  </p>
                  
                  <div className="flex items-center gap-1 text-[11px] text-neutral-300 pl-7 font-light">
                    <MapPin className="w-3 h-3 text-neutral-400" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2 liquid-glass-card p-3.5 rounded-xl">
                  <h4 className="text-[10px] font-mono uppercase text-neutral-400 font-semibold tracking-wider">
                    Program Highlights
                  </h4>
                  {edu.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-neutral-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-neutral-300 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics Bottom Row */}
              {edu.metrics && edu.metrics.length > 0 && (
                <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                  {edu.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="p-2.5 rounded-xl liquid-glass-card text-center">
                      <div className="text-lg font-bold text-white tracking-tight">
                        {m.value}
                      </div>
                      <div className="text-[10px] font-mono uppercase text-neutral-300 mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
