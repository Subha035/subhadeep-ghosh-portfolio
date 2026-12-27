import React from 'react';
import { ArrowUpRight, GitCommitHorizontal, Github } from 'lucide-react';
import { gitHubData as gh } from '../data/portfolioData';
import { Counter, Reveal, SectionHeading } from './ui';

export default function GitHubSection() {
  const maxRepos = Math.max(...gh.languages.map((l) => l.repos));
  return (
    <section id="github" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="GitHub · @Subha035"
          accentClass="text-purple-300"
          title="Public work, updated weekly"
          description={`Shipping in the open since ${gh.since} — including two repos maintained almost daily (SmartDocs and the LeetCode solutions archive).`}
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Snapshot card */}
          <Reveal className="lg:col-span-2">
            <div className="surface h-full rounded-3xl p-7 shadow-card sm:p-8">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-display text-3xl font-bold text-white">
                    <Counter to={gh.publicRepos} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-500">public repos</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">
                    <Counter to={gh.contributionsLastYear} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-500">contributions / year</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">
                    <Counter to={gh.decemberCommits} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-500">commits Dec 2026</p>
                </div>
              </div>

              <h3 className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Repos by primary language
              </h3>
              <ul className="mt-4 space-y-3.5">
                {gh.languages.map((l) => (
                  <li key={l.name}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-slate-200">{l.name}</span>
                      <span className="font-mono text-xs text-slate-500">{l.repos} {l.repos === 1 ? 'repo' : 'repos'}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-sky-400"
                        style={{ width: `${(l.repos / maxRepos) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-slate-500">
                Auto-synced daily from the GitHub API (with LeetCode and TakeUForward) via GitHub Actions · Java leads, with web (HTML/JS) and Android (Kotlin) alongside.
              </p>
            </div>
          </Reveal>

          {/* Recently active */}
          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="surface h-full rounded-3xl p-7 shadow-card sm:p-8">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                <GitCommitHorizontal className="h-4 w-4 text-purple-300" /> Recently active
              </h3>
              <ul className="mt-3 divide-y divide-white/[0.06]">
                {gh.recent.map((r) => (
                  <li key={r.name}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-mono text-sm font-semibold text-slate-100 transition-colors group-hover:text-purple-300">
                          {r.name}
                        </span>
                        <span className="mt-0.5 block truncate text-sm text-slate-500">{r.detail}</span>
                      </span>
                      <span className="hidden shrink-0 text-right sm:block">
                        <span className="block font-mono text-[11px] text-slate-400">{r.lang}</span>
                        <span className="block font-mono text-[11px] text-slate-600">{r.when}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={gh.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-500/15 px-5 py-3 text-sm font-semibold text-purple-200 ring-1 ring-inset ring-purple-400/30 transition-all hover:bg-purple-500/25 active:scale-[0.98]"
              >
                <Github className="h-4 w-4" /> View all repositories <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
