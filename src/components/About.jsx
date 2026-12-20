import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Building2, GraduationCap, MapPin, User } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP = {
  User,
  GraduationCap,
  Building2,
  MapPin,
  BookOpen,
  Award,
};

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile Overview"
          title="About Me"
          subtitle="Background, academic journey, and focus areas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 glass-card rounded-3xl p-7 sm:p-8 space-y-5 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-slate-300 text-base leading-relaxed">
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* 6 Personal Information Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_CONTENT.infoCards.map((card, index) => {
              const Icon = ICON_MAP[card.icon] || User;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {card.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-white leading-snug">
                      {card.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
