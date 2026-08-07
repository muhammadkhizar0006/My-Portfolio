import { PORTFOLIO_DATA } from '../data/portfolioData';
import { DollarSign, Briefcase, Code, Globe2, Layers } from 'lucide-react';
import { motion } from 'motion/react';

export default function SkillsSection() {
  const { skillCategories, languages } = PORTFOLIO_DATA;

  const getCategoryIcon = (catName: string) => {
    if (catName.includes('Finance')) return <DollarSign className="w-4 h-4 text-neutral-300" />;
    if (catName.includes('Business')) return <Briefcase className="w-4 h-4 text-neutral-300" />;
    if (catName.includes('Venture')) return <Layers className="w-4 h-4 text-neutral-300" />;
    if (catName.includes('Tech')) return <Code className="w-4 h-4 text-neutral-300" />;
    return <Layers className="w-4 h-4 text-neutral-400" />;
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium mb-2">
            Technical & Strategic Toolkit
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Skills & Competencies
          </h2>
        </div>

        {/* Skill Categories Grid (Symmetric 2x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl liquid-glass-panel flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/10">
                  <div className="p-2 rounded-xl bg-white/10 border border-white/20">
                    {getCategoryIcon(cat.category)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {cat.category}
                    </h3>
                    <span className="text-[10px] text-neutral-300 font-mono">
                      Core Domain
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-200 leading-relaxed font-light mb-4">
                  {cat.description}
                </p>

                <div className="space-y-2">
                  {cat.skills.map((skill) => (
                    <div 
                      key={skill.name}
                      className="p-3 rounded-xl liquid-glass-card"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-xs font-bold text-white">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full liquid-glass-pill text-neutral-200">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[10px] text-neutral-300 leading-snug">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-2xl liquid-glass-panel"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-white/10 border border-white/20 text-white">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Languages
                </h3>
                <p className="text-[11px] text-neutral-300">
                  Global communication proficiency for international commerce
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono uppercase text-neutral-200 liquid-glass-pill px-3 py-1">
              Multilingual Capabilities
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {languages.map((lang) => (
              <div key={lang.name} className="p-4 rounded-xl liquid-glass-card space-y-2.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-white">{lang.name}</span>
                  <span className="text-[10px] font-mono text-neutral-200 font-semibold liquid-glass-pill px-2.5 py-0.5">
                    {lang.proficiency}
                  </span>
                </div>
                <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-white/10 p-0.5 shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-neutral-200 to-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                    style={{ width: `${lang.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
