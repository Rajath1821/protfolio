import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#080B12]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Identity */}
          <div className="space-y-2 max-w-md">
            <a
              href="#home"
              className="font-display text-xl font-extrabold tracking-tight text-white inline-flex items-center"
            >
              <span>{PERSONAL_INFO.fullName}</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              Personal portfolio showcasing academic background, technical skills, and practical software &amp; AI projects.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[#3B82F6]/40 text-slate-300 hover:text-white transition-all"
            >
              <Github className="w-5 h-5" />
            </a>

            {PERSONAL_INFO.linkedinUrl && (
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[#8B5CF6]/40 text-slate-300 hover:text-white transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-[#3B82F6]/40 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 text-[#3B82F6]" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-400">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p>Designed and Developed with ❤️ by Rajathesh.</p>
        </div>
      </div>
    </footer>
  );
}
