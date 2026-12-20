import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TechLogo } from './TechIcons';

function useTypingEffect(phrases, typingSpeed = 62, deletingSpeed = 36, pauseMs = 1700) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentPhrase.slice(0, displayText.length + 1);
          setDisplayText(next);
          if (next === currentPhrase) {
            setTimeout(() => setIsDeleting(true), pauseMs);
          }
        } else {
          const next = currentPhrase.slice(0, displayText.length - 1);
          setDisplayText(next);
          if (next === '') {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % phrases.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return displayText;
}

const FLOATING_TECH = [
  { id: 'python', label: 'Python', pos: '-top-3 left-4 sm:left-6', delay: 0 },
  { id: 'react', label: 'React', pos: 'top-10 -right-3 sm:-right-5', delay: 0.8 },
  { id: 'java', label: 'Java', pos: 'bottom-16 -left-4 sm:-left-6', delay: 1.4 },
  { id: 'tensorflow', label: 'TensorFlow', pos: '-bottom-3 right-6 sm:right-10', delay: 0.5 },
  { id: 'arduino', label: 'Arduino', pos: 'top-1/2 -right-5 hidden sm:flex', delay: 1.9 },
];

export function Hero({ onDownloadResume }) {
  const typedText = useTypingEffect(PERSONAL_INFO.typingPhrases);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Subtle Institution Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101827]/90 border border-white/10 text-xs sm:text-sm text-slate-300 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>The National Institute of Engineering, Mysuru</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
                Hi, I&apos;m{' '}
                <span className="gradient-text block sm:inline">
                  {PERSONAL_INFO.fullName}
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-blue-300/95 tracking-wide">
                {PERSONAL_INFO.subtitle}
              </p>
            </div>

            {/* Typing Animation */}
            <div className="flex items-center gap-2.5 min-h-[2.25rem] font-mono text-base sm:text-lg text-slate-200">
              <span className="text-[#8B5CF6] font-semibold">&gt;_</span>
              <span className="text-slate-100">{typedText}</span>
              <span
                className="inline-block w-[2px] h-5 bg-[#3B82F6] animate-pulse"
                aria-hidden="true"
              />
            </div>

            {/* Introduction */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white btn-gradient shadow-glow cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-100 bg-[#101827]/80 hover:bg-[#101827] border border-white/15 hover:border-[#3B82F6]/50 backdrop-blur-md transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#3B82F6]" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#3B82F6]/40 text-sm text-slate-200 hover:text-white transition-all"
              >
                <Github className="w-4 h-4 text-[#3B82F6]" />
                <span>GitHub</span>
              </a>

              {PERSONAL_INFO.linkedinUrl && (
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#8B5CF6]/40 text-sm text-slate-200 hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4 text-[#8B5CF6]" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Visual Profile Card with Animated Gradient Circles & Floating Tech Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 flex items-center justify-center">
              {/* Outer Glowing Orb */}
              <div
                className="absolute inset-4 rounded-full blur-3xl opacity-45 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(139,92,246,0.35) 60%, transparent 100%)',
                }}
              />

              {/* Animated Outer Gradient Ring */}
              <div
                className="absolute inset-0 rounded-full p-[1.5px] animate-spin-slow pointer-events-none"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(59,130,246,0.75), rgba(139,92,246,0.2), rgba(59,130,246,0.05), rgba(139,92,246,0.75))',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'exclude',
                  WebkitMaskComposite: 'xor',
                }}
              />

              {/* Secondary Reverse Ring */}
              <div className="absolute inset-5 rounded-full border border-dashed border-white/15 animate-spin-reverse pointer-events-none" />

              {/* Profile Photo Container */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full p-1.5 bg-gradient-to-br from-[#3B82F6] via-[#6366F1] to-[#8B5CF6] shadow-glow">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#101827] ring-4 ring-[#080B12]">
                  <img
                    src={PERSONAL_INFO.profilePhoto}
                    alt={PERSONAL_INFO.fullName}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Floating Tech Icons */}
              {FLOATING_TECH.map((item) => (
                <motion.div
                  key={item.id}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: item.delay,
                  }}
                  title={item.label}
                  className={`absolute ${item.pos} flex items-center justify-center w-12 h-12 rounded-2xl glass-card border border-white/15 shadow-lg`}
                >
                  <TechLogo id={item.id} className="w-6 h-6" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
