import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileSearch,
  Github,
  PlayCircle,
  Sigma,
  CopyCheck,
  UserCheck,
  FolderGit2,
} from 'lucide-react';
import { featuredProject, projectsData, projectCategories, archiveProjects, personalDetails } from '../data/portfolioData';
import { Reveal, SectionHeading } from './ui';
import { cn } from '../utils/cn';

function StackChips({ stack }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {stack.map((t) => (
        <li
          key={t}
          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-300"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject() {
  const p = featuredProject;
  const checks = [
    { Icon: FileSearch, label: 'PDF / scan intake', detail: 'Apache PDFBox text layer + Gemini vision fallback' },
    { Icon: Sigma, label: 'Arithmetic re-verified', detail: 'Line sums, GST/VAT, discounts — BigDecimal-exact' },
    { Icon: CopyCheck, label: 'Duplicate risk screened', detail: 'Normalised vendor + invoice-number matching' },
    { Icon: UserCheck, label: 'Human approves', detail: 'VERIFIED means eligible for review — never auto-paid' },
  ];
  return (
    <Reveal>
      <article className="surface relative overflow-hidden rounded-3xl shadow-card">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-sky-400 to-emerald-400" aria-hidden="true" />
        <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-brand-400/30 bg-brand-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-300">
                Featured project
              </span>
              <span className="font-mono text-xs text-slate-500">{p.period}</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{p.title}</h3>
            <p className="mt-2 font-medium text-brand-300">{p.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{p.description}</p>
            <ul className="mt-5 space-y-3">
              {p.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <StackChips stack={p.stack} />
            </div>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href={p.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-[0.98]"
              >
                Live app <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={p.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-all hover:border-white/30 active:scale-[0.98]"
              >
                <PlayCircle className="h-4 w-4 text-brand-300" /> Demo video
              </a>
              <a
                href={p.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-all hover:border-white/30 active:scale-[0.98]"
              >
                <Github className="h-4 w-4" /> Source code
              </a>
            </div>
          </div>

          {/* Illustrative workbench mock, drawn in pure JSX/CSS */}
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-slate-500">Illustrative workbench view</p>
            <div className="rounded-2xl border border-white/10 bg-ink-900/90 p-5 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                <div>
                  <p className="font-mono text-sm font-semibold text-white">INV-2026-1042</p>
                  <p className="text-xs text-slate-500">Acme Supplies · PDF intake</p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  VERIFIED
                </span>
              </div>
              <ul className="divide-y divide-white/[0.06]">
                {checks.map(({ Icon, label, detail }) => (
                  <li key={label} className="flex items-center gap-3.5 py-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-brand-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-100">{label}</span>
                      <span className="block truncate text-xs text-slate-500">{detail}</span>
                    </span>
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  </li>
                ))}
                <li className="flex items-center gap-3.5 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-300">
                    <Clock3 className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-slate-100">Awaiting human approval</span>
                    <span className="block truncate text-xs text-slate-500">Nothing is ever auto-approved or paid</span>
                  </span>
                </li>
              </ul>
              <p className="border-t border-white/[0.07] pt-4 font-mono text-[11px] leading-relaxed text-slate-500">
                Gemini extracts → Java re-checks every number → a person decides.
              </p>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const filtered =
    filter === 'all' ? projectsData : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects with live demos and source"
          description="Real repositories, real deployments. Where a project has no public deployment, only the source is linked — no dead demo buttons."
        />

        <FeaturedProject />

        {/* Filters */}
        <div className="mt-14 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
          <FolderGit2 className="mr-1 h-4 w-4 text-slate-500" />
          {projectCategories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all active:scale-95',
                filter === c.id
                  ? 'bg-white text-ink-950 shadow-card'
                  : 'border border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white'
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="surface surface-hover group flex flex-col rounded-3xl p-7 shadow-card"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                    {p.categoryLabel}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{p.year}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-brand-300">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{p.description}</p>
                <ul className="mt-4 space-y-2">
                  {p.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-relaxed text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-6 mt-5">
                  <StackChips stack={p.stack} />
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-5">
                  <span className="flex items-center gap-4">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 transition-colors hover:text-white"
                    >
                      <Github className="h-4 w-4 text-purple-400" /> Source
                    </a>
                    {p.extra && (
                      <a
                        href={p.extra.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-slate-400 transition-colors hover:text-emerald-300"
                      >
                        {p.extra.label} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </span>
                  <span className="ml-auto">
                    {p.demo ? (
                      <a
                        href={p.demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-300 transition-colors hover:text-brand-200"
                      >
                        {p.demo.label} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-slate-600">Source only</span>
                    )}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

          {filter === 'all' && (
            <motion.a
              layout
              href={personalDetails.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-white/15 p-7 text-center transition-all hover:border-purple-400/50 hover:bg-purple-400/[0.04]"
            >
              <Github className="h-8 w-8 text-purple-400 transition-transform group-hover:scale-110" />
              <span className="font-display text-lg font-bold text-white">27 public repositories</span>
              <span className="max-w-xs text-sm text-slate-500">
                Browse experiments, coursework and earlier builds on GitHub.
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-purple-300">
                github.com/Subha035 <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
          )}
        </motion.div>

        {/* Archive rows */}
        <Reveal className="mt-16">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            More on GitHub — earlier &amp; smaller builds
          </h3>
          <ul className="mt-4 divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {archiveProjects.map((a) => (
              <li key={a.name}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4 transition-colors"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-slate-100 transition-colors group-hover:text-brand-300">
                      {a.name}
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-slate-500">{a.description}</span>
                  </span>
                  <span className="hidden shrink-0 font-mono text-xs text-slate-500 md:block">{a.meta}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-300" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
