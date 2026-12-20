import React from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck, Code2, Layers, Terminal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_AND_COURSES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const COURSE_ICONS = [Code2, Terminal, Layers];

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones & Learning"
          title="Achievements & Courses"
          subtitle="Recognition and foundational coursework completed alongside my degrees."
        />

        {/* Highlighted Achievement */}
        <div className="mb-10">
          {ACHIEVEMENTS_AND_COURSES.achievements.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="glass-card glass-card-hover rounded-3xl p-7 sm:p-8 relative overflow-hidden border border-[#3B82F6]/30"
            >
              <div
                className="absolute -right-20 -top-20 w-64 h-64 rounded-full blur-3xl pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.22), transparent 70%)' }}
              />
              <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3B82F6]/25 to-[#8B5CF6]/25 border border-[#3B82F6]/40 flex items-center justify-center shrink-0 shadow-glow">
                  <Trophy className="w-8 h-8 text-amber-300" />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-block text-xs font-mono uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-400/20 px-3 py-0.5 rounded-full">
                    Achievement
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS_AND_COURSES.courses.map((course, idx) => {
            const Icon = COURSE_ICONS[idx % COURSE_ICONS.length];
            return (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-white/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#3B82F6]" />
                    </div>
                    <BookOpenCheck className="w-5 h-5 text-slate-500" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-violet-300">
                    {course.category}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-white">
                    {course.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] text-xs font-mono text-slate-400">
                  Completed Coursework
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
