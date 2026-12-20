import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Brain,
  CheckCircle2,
  Cpu,
  Dumbbell,
  ExternalLink,
  Gauge,
  Github,
  Layers,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function ProjectVisualPreview({ project }) {
  switch (project.id) {
    case 'wastify':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1726] via-[#101827] to-[#081F1A] border border-white/10 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
              <Cpu className="w-3 h-3" /> YOLOv8n + Arduino
            </span>
            <span className="text-[11px] font-mono text-slate-400">~25 ms</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-center">
              <div className="text-lg font-bold text-emerald-400 font-mono">95%</div>
              <div className="text-[10px] text-slate-400">Accuracy</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-center">
              <div className="text-lg font-bold text-blue-400 font-mono">500</div>
              <div className="text-[10px] text-slate-400">Test Images</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-center">
              <div className="text-lg font-bold text-violet-400 font-mono">2 Bins</div>
              <div className="text-[10px] text-slate-400">Dry / Wet</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>HC-SR04 • Servo • LCD</span>
            <span className="text-emerald-400">USB Serial</span>
          </div>
        </div>
      );

    case 'rg-fire-flex-gym':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#101827] to-[#17122B] border border-white/10 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-blue-300 bg-blue-500/10 border border-blue-500/30 px-2.5 py-0.5 rounded-full">
              <Dumbbell className="w-3 h-3" /> Smart Gym Portal
            </span>
            <span className="text-[11px] font-mono text-emerald-400">Live on Vercel</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
              <div className="text-[11px] font-semibold text-white">Member Portal</div>
              <div className="text-[10px] text-slate-400 mt-0.5">QR Pass • Attendance • PDF</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
              <div className="text-[11px] font-semibold text-white">Admin Dashboard</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Members • Turnstile • CSV</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>React • TypeScript • Tailwind</span>
            <span className="text-blue-400">Mysuru</span>
          </div>
        </div>
      );

    case 'eventify-hub':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#131129] via-[#101827] to-[#0B1426] border border-white/10 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-violet-300 bg-violet-500/10 border border-violet-500/30 px-2.5 py-0.5 rounded-full">
              <ShoppingBag className="w-3 h-3" /> E-Commerce
            </span>
            <span className="text-[11px] font-mono text-slate-400">PHP + MySQL</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-center">
              <div className="text-xs font-semibold text-white">Catalogue</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Browse</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-center">
              <div className="text-xs font-semibold text-blue-300">Cart</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Qty Sync</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-center">
              <div className="text-xs font-semibold text-violet-300">Checkout</div>
              <div className="text-[10px] text-slate-400 mt-0.5">DB Orders</div>
            </div>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            Event Products • Relational Storefront
          </div>
        </div>
      );

    case 'apartment-visitor':
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1726] via-[#101827] to-[#0C1D2E] border border-white/10 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
              <ShieldCheck className="w-3 h-3" /> Role-Based Access
            </span>
            <span className="text-[11px] font-mono text-slate-400">SQL Triggers</span>
          </div>
          <div className="space-y-2 my-auto">
            <div className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs">
              <span className="text-slate-200 font-medium">Normalized Schema</span>
              <span className="text-cyan-300 font-mono">MySQL</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs">
              <span className="text-slate-200 font-medium">Triggers &amp; Assertions</span>
              <span className="text-blue-300 font-mono">Integrity</span>
            </div>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            Visitor Logging • Secure Auth
          </div>
        </div>
      );

    case 'brain-tumor':
    default:
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#160F29] via-[#101827] to-[#0D1528] border border-white/10 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/30 px-2.5 py-0.5 rounded-full">
              <Brain className="w-3 h-3" /> Medical AI
            </span>
            <span className="text-[11px] font-mono text-slate-400">4 Classes</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
              <div className="text-xs font-bold text-purple-300 font-mono">VGG16</div>
              <div className="text-[10px] text-slate-400 mt-0.5">CNN Architecture</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
              <div className="text-xs font-bold text-blue-300 font-mono">ResNet10</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Deep Residual Net</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>MRI Image Upload</span>
            <span className="text-purple-300">Flask Prediction</span>
          </div>
        </div>
      );
  }
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="My Projects"
          subtitle="Academic and practical applications spanning web engineering, database systems, IoT, and deep learning."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => {
            const visibleFeatures = project.features.slice(0, 4);
            const hasMoreFeatures = project.features.length > 4;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.48, delay: index * 0.06 }}
                className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Visual Preview */}
                  <ProjectVisualPreview project={project} />

                  {/* Category + Title */}
                  <div className="mt-5 space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-blue-300">
                      <Layers className="w-3.5 h-3.5" />
                      {project.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Performance Highlights (Wastify) */}
                  {project.performance.length > 0 && (
                    <div className="mt-4 p-3 rounded-2xl bg-emerald-500/[0.07] border border-emerald-500/20 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-300 uppercase tracking-wider">
                        <Gauge className="w-3.5 h-3.5" />
                        Performance
                      </div>
                      {project.performance.map((metric) => (
                        <p key={metric} className="text-xs text-slate-200 flex items-center gap-2">
                          <Activity className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span>{metric}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Key Features */}
                  <div className="mt-4 space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Key Features
                    </h4>
                    <ul className="space-y-1.5">
                      {visibleFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {hasMoreFeatures && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors pt-1 cursor-pointer"
                      >
                        + View all {project.features.length} features
                      </button>
                    )}
                  </div>
                </div>

                {/* Technologies + Action Buttons */}
                <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-slate-200 bg-[#080B12]/80 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#3B82F6]/40 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Source Code</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white btn-gradient"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {!project.githubUrl && !project.liveUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-all cursor-pointer"
                      >
                        <span>Inspect Project Details</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 border border-white/15"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-blue-300">
                    {selectedProject.category}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.performance.length > 0 && (
                <div className="mt-5 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-1.5">
                  <div className="text-xs font-mono font-semibold text-emerald-300 uppercase">
                    Performance Metrics
                  </div>
                  {selectedProject.performance.map((metric) => (
                    <p key={metric} className="text-sm text-slate-100">
                      • {metric}
                    </p>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Complete Feature List
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-200 bg-white/[0.03] border border-white/[0.06] rounded-xl p-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono text-blue-200 bg-blue-500/10 border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Source Code</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white btn-gradient"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
