import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TechLogo } from './TechIcons';

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="My Technical Skills"
          subtitle="Languages, frameworks, AI/ML technologies, databases, and tools I work with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: catIdx * 0.06 }}
              className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col relative overflow-hidden"
            >
              {/* Subtle Top Glow Strip */}
              <div
                className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${category.accent} pointer-events-none`}
              />

              <div className="relative flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {category.title}
                </h3>
                <span className="text-xs font-mono text-slate-400 bg-white/[0.04] border border-white/10 px-2.5 py-0.5 rounded-full">
                  {category.skills.length}
                </span>
              </div>

              <div className="relative grid grid-cols-2 gap-2.5">
                {category.skills.map((skill) => (
                  <motion.div
                    key={`${category.title}-${skill.name}`}
                    whileHover={{ y: -2, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#080B12]/70 border border-white/[0.07] hover:border-[#3B82F6]/40 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
                      <TechLogo id={skill.icon} className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
