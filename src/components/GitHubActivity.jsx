import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Code2, ExternalLink, Flame, FolderGit2, Github, Users } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const USERNAME = PERSONAL_INFO.githubUsername;

const STATS_URL = `https://github-readme-stats.vercel.app/api?username=${USERNAME}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=101827`;
const LANGS_URL = `https://github-readme-stats.vercel.app/api/top-langs/?username=${USERNAME}&layout=compact&theme=tokyonight&hide_border=true&bg_color=101827`;
const STREAK_URL = `https://streak-stats.demolab.com?user=${USERNAME}&theme=tokyonight&hide_border=true&background=101827`;
const GRAPH_URL = `https://github-readme-activity-graph.vercel.app/graph?username=${USERNAME}&theme=tokyo-night&hide_border=true&bg_color=101827`;

export function GitHubActivity() {
  const [failedCards, setFailedCards] = useState({
    stats: false,
    langs: false,
    streak: false,
    graph: false,
  });
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function loadGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`),
          fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`),
        ]);
        if (!cancelled && userRes.ok) {
          setProfile(await userRes.json());
        }
        if (!cancelled && reposRes.ok) {
          const repoList = await reposRes.json();
          if (Array.isArray(repoList)) {
            setRepos(repoList);
          }
        }
      } catch {
        // Ignore network errors silently; fallback cards still render clean static info.
      }
    }

    loadGitHubData();
    return () => {
      cancelled = true;
    };
  }, []);

  const markFailed = (key) => {
    setFailedCards((prev) => ({ ...prev, [key]: true }));
  };

  const languageCounts = repos.reduce((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});
  const topLanguages = Object.entries(languageCounts).sort((a, b) => b[1] - a[1]);

  return (
    <section id="github" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Open Source & Code"
          title="My GitHub Activity"
          subtitle={`Contributions, repositories, and language statistics for @${USERNAME}.`}
        />

        {/* Live GitHub Profile Quick Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
              <Github className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">Username</div>
              <div className="text-base font-bold text-white">@{USERNAME}</div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center shrink-0">
              <FolderGit2 className="w-5 h-5 text-[#8B5CF6]" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">Public Repos</div>
              <div className="text-base font-bold text-white font-mono">
                {profile ? profile.public_repos : repos.length || '—'}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">Followers</div>
              <div className="text-base font-bold text-white font-mono">
                {profile ? profile.followers : '—'}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400">Primary Repo</div>
              <div className="text-sm font-bold text-white truncate max-w-[130px]">
                rg-flex-fire-fitness
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats + Top Languages + Streak Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* GitHub Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-3xl p-5 flex flex-col justify-center items-center min-h-[210px]"
          >
            {!failedCards.stats ? (
              <img
                src={STATS_URL}
                alt={`${USERNAME} GitHub Statistics`}
                loading="lazy"
                onError={() => markFailed('stats')}
                className="w-full max-w-md rounded-xl object-contain"
              />
            ) : (
              <div className="w-full space-y-3 text-left p-2">
                <div className="flex items-center gap-2 text-blue-300 font-semibold">
                  <Activity className="w-5 h-5" />
                  <span>GitHub Profile Summary</span>
                </div>
                <p className="text-sm text-slate-300">
                  Public repositories: <strong className="text-white">{profile?.public_repos ?? repos.length}</strong>
                </p>
                <p className="text-sm text-slate-300">
                  Followers / Following:{' '}
                  <strong className="text-white">
                    {profile ? `${profile.followers} / ${profile.following}` : 'Active on GitHub'}
                  </strong>
                </p>
                <p className="text-xs text-slate-400 font-mono">
                  External stats image service is currently unavailable; displaying live GitHub API data.
                </p>
              </div>
            )}
          </motion.div>

          {/* Top Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-3xl p-5 flex flex-col justify-center items-center min-h-[210px]"
          >
            {!failedCards.langs ? (
              <img
                src={LANGS_URL}
                alt={`${USERNAME} Top Languages`}
                loading="lazy"
                onError={() => markFailed('langs')}
                className="w-full max-w-md rounded-xl object-contain"
              />
            ) : (
              <div className="w-full space-y-3 p-2">
                <div className="flex items-center gap-2 text-violet-300 font-semibold">
                  <Code2 className="w-5 h-5" />
                  <span>Most Used Languages</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {topLanguages.length > 0 ? (
                    topLanguages.map(([lang, count]) => (
                      <span
                        key={lang}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/[0.05] border border-white/10 text-slate-200"
                      >
                        {lang} ({count})
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-slate-300">
                      Python, TypeScript, JavaScript, PHP, HTML, CSS
                    </span>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Streak + Contribution Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 glass-card rounded-3xl p-5 flex flex-col justify-center items-center min-h-[210px]"
          >
            {!failedCards.streak ? (
              <img
                src={STREAK_URL}
                alt={`${USERNAME} GitHub Streak`}
                loading="lazy"
                onError={() => markFailed('streak')}
                className="w-full rounded-xl object-contain"
              />
            ) : (
              <div className="w-full space-y-2.5 p-2">
                <div className="flex items-center gap-2 text-amber-300 font-semibold">
                  <Flame className="w-5 h-5" />
                  <span>Contribution Streak</span>
                </div>
                <p className="text-sm text-slate-300">
                  Streak stats service is temporarily unavailable. Explore commits and activity directly on GitHub.
                </p>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-3xl p-5 flex flex-col justify-center items-center min-h-[210px]"
          >
            {!failedCards.graph ? (
              <img
                src={GRAPH_URL}
                alt={`${USERNAME} Contribution Graph`}
                loading="lazy"
                onError={() => markFailed('graph')}
                className="w-full rounded-xl object-contain"
              />
            ) : (
              <div className="w-full space-y-3 p-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Recent Repositories</span>
                  <span className="text-xs font-mono text-slate-400">@{USERNAME}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {repos.slice(0, 4).map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                    >
                      <div className="text-sm font-semibold text-blue-300 truncate">
                        {repo.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 font-mono">
                        {repo.language || 'Repository'}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* View Profile Button */}
        <div className="flex justify-center">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white btn-gradient shadow-glow"
          >
            <Github className="w-5 h-5" />
            <span>View GitHub Profile</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
