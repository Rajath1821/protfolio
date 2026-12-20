import React from 'react';
import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="text-center max-w-2xl mx-auto mb-14"
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase text-blue-300 bg-blue-500/10 border border-blue-500/20 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-slate-400 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-5 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
    </motion.div>
  );
}
