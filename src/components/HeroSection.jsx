import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Code2, GraduationCap, Github, Linkedin, MapPin } from 'lucide-react';
import { personalDetails, heroStats, leetCodeData, gitHubData } from '../data/portfolioData';
import { Counter } from './ui';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background: grid + soft glows */}
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-600/20 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Intro */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {personalDetails.availability}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {personalDetails.name}
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-transparent sm:text-3xl bg-gradient-to-r from-brand-400 via-sky-400 to-emerald-400 bg-clip-text"
            >
              {personalDetails.role}
            </motion.p>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {personalDetails.summary}
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-[0.98]"
              >
                Explore projects <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={personalDetails.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 transition-all hover:border-sky-400/40 hover:text-sky-300 active:scale-[0.98]"
              >
                <Linkedin className="h-4 w-4" /> Connect on LinkedIn
              </a>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand-400" /> {personalDetails.location}
              </span>
              <span className="inline-flex items-center gap-4">
                <a href={personalDetails.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-400 transition-colors hover:text-white">
                  <Github className="h-5 w-5" />
                </a>
                <a href={personalDetails.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-400 transition-colors hover:text-sky-400">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href={personalDetails.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="text-slate-400 transition-colors hover:text-amber-400">
                  <Code2 className="h-5 w-5" />
                </a>
                <a href={personalDetails.socials.takeuforward} target="_blank" rel="noopener noreferrer" aria-label="TakeUForward" className="text-slate-400 transition-colors hover:text-emerald-300">
                  <GraduationCap className="h-5 w-5" />
                </a>
              </span>
            </motion.div>
          </div>

          {/* Avatar card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5"
          >
            <div className="surface relative overflow-hidden rounded-3xl shadow-card">
              <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-brand-600/40 via-ink-800 to-sky-500/25 sm:aspect-[4/5] lg:aspect-[4/4.4]">
                <span className="font-display text-8xl font-bold text-white/15 select-none" aria-hidden="true">
                  SG
                </span>
                <img
                  src={personalDetails.photo || personalDetails.avatarUrl}
                  alt={personalDetails.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-950/95 via-ink-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-lg font-bold text-white">{personalDetails.name}</p>
                  <p className="font-mono text-xs text-slate-400">@Subha035 · GitHub since {gitHubData.since}</p>
                  <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
                    <div>
                      <p className="font-display text-base font-bold text-white">{gitHubData.publicRepos}</p>
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">Repos</p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-white">{leetCodeData.totalSolved.toLocaleString('en-US')}</p>
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">LC solved</p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-white">{leetCodeData.contest.rating.toLocaleString('en-US')}</p>
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">Rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <a
              href={leetCodeData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -left-3 top-5 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-ink-900/90 px-3 py-1.5 text-xs font-semibold text-amber-300 shadow-card backdrop-blur transition-colors hover:border-amber-400/60 sm:-left-5"
            >
              <Code2 className="h-3.5 w-3.5" /> LeetCode Knight · {leetCodeData.contest.rating.toLocaleString('en-US')}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </motion.div>
        </div>

        {/* Stats band */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] lg:grid-cols-4"
        >
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              className={
                'p-6 ' +
                (i % 2 === 0 ? 'border-r border-white/10 ' : '') +
                (i < 2 ? 'border-b border-white/10 lg:border-b-0 ' : '') +
                (i === 1 ? 'lg:border-r lg:border-white/10' : '') +
                (i === 2 ? 'border-t border-white/10 lg:border-t-0' : '') +
                (i === 3 ? 'border-t border-white/10 lg:border-t-0' : '')
              }
            >
              <dd className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-1.5 text-sm font-medium text-slate-300">{s.label}</dt>
              <p className="mt-0.5 text-xs text-slate-500">{s.sub}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
