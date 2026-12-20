import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Award } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Journey"
          title="Education"
          subtitle="Formal computer applications degrees and academic performance."
        />

        <div className="relative">
          {/* Vertical Animated Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute left-6 sm:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-transparent"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="relative pl-16 sm:pl-20"
              >
                {/* Graduation Node */}
                <div className="absolute left-0 sm:left-2 top-6 w-12 h-12 rounded-2xl bg-[#101827] border border-[#3B82F6]/50 shadow-glow flex items-center justify-center z-10">
                  <GraduationCap className="w-6 h-6 text-[#3B82F6]" />
                </div>

                {/* Timeline Card */}
                <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 text-xs font-mono text-blue-300 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{edu.duration}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-violet-300">{edu.status}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white pt-1">
                        {edu.institution}
                      </h3>
                      <p className="text-base sm:text-lg font-medium text-blue-300">
                        {edu.degree}
                      </p>
                    </div>

                    {/* CGPA Pill */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-[#3B82F6]/15 to-[#8B5CF6]/15 border border-white/15">
                      <Award className="w-4 h-4 text-[#8B5CF6]" />
                      <span className="text-xs uppercase tracking-wider text-slate-300 font-mono">
                        CGPA
                      </span>
                      <span className="text-lg font-bold text-white font-mono">
                        {edu.cgpa}
                      </span>
                    </div>
                  </div>

                  {edu.highlights?.length > 0 && (
                    <ul className="mt-5 pt-4 border-t border-white/[0.07] space-y-2">
                      {edu.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
