import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { NAV_LINKS } from './data/portfolioData';
import { handleResumeDownload } from './utils/resumeDownload';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { GitHubActivity } from './components/GitHubActivity';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observers = [];

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0.05,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    return () => {
      observers.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  const triggerResumeDownload = async () => {
    await handleResumeDownload((message) => {
      setNotice(message);
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col text-slate-100">
      <BackgroundEffects />
      <Navbar activeSection={activeSection} onDownloadResume={triggerResumeDownload} />

      <main className="flex-1">
        <Hero onDownloadResume={triggerResumeDownload} />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Achievements />
        <GitHubActivity />
        <Contact />
      </main>

      <Footer />

      {/* Honest Resume Notice Toast if public/resume.pdf has not been added yet */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm glass-card rounded-2xl p-4 border border-blue-500/40 shadow-glow flex items-start gap-3"
          >
            <Info className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{notice}</p>
            <button
              type="button"
              onClick={() => setNotice('')}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
