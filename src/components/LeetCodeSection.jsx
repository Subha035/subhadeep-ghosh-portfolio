import React from 'react';
import { ArrowUpRight, Github, Award, CalendarDays, Flame, Medal, GraduationCap } from 'lucide-react';
import { leetCodeData as lc } from '../data/portfolioData';
import { Counter, Reveal, SectionHeading } from './ui';

function Bar({ label, valueText, pct, barClass }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-slate-200">{label}</span>
        <span className="font-mono text-xs text-slate-500">{valueText}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.07]">
        <div className={`h-full rounded-full ${barClass}`} style={{ width: `${Math.max(pct, 1.5)}%` }} />
      </div>
    </div>
  );
}

function ContestSparkline() {
  const { history } = lc.contest;
  const W = 280;
  const H = 76;
  const PAD = 8;
  const min = 1300;
  const max = 1900;
  const pts = history.map((v, i) => {
    const x = PAD + (i * (W - PAD * 2)) / (history.length - 1);
    const y = H - PAD - ((v - min) / (max - min)) * (H - PAD * 2);
    return [x, y];
  });
  const line = pts.map((p) => p.join(',')).join(' ');
  const area = `${PAD},${H - PAD} ${line} ${W - PAD},${H - PAD}`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label={`Contest rating trend from ${history[0]} to ${history[history.length - 1]}`}>
      <polygon points={area} fill="rgba(251,191,36,0.10)" />
      <polyline points={line} fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 4 : 2.5} fill={i === pts.length - 1 ? '#fbbf24' : '#0a0f16'} stroke="#fbbf24" strokeWidth="1.5" />
      ))}
      <text x={pts[0][0]} y={pts[0][1] - 8} fill="#94a3b8" fontSize="10" fontFamily="monospace">
        {history[0].toLocaleString('en-US')}
      </text>
      <text x={last[0]} y={last[1] - 10} fill="#fcd34d" fontSize="11" fontWeight="700" fontFamily="monospace" textAnchor="end">
        {history[history.length - 1].toLocaleString('en-US')}
      </text>
    </svg>
  );
}

export default function LeetCodeSection() {
  const pct = Math.round((lc.totalSolved / lc.totalProblems) * 100);
  const R = 58;
  const C = 2 * Math.PI * R;
  const dash = (lc.totalSolved / lc.totalProblems) * C;

  return (
    <section id="leetcode" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-amber-500/[0.07] blur-[110px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={`LeetCode · @${lc.username}`}
          accentClass="text-amber-300"
          title={`${lc.totalSolved.toLocaleString('en-US')} problems solved — in Java, mostly`}
          description={lc.snapshotNote}
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Solved ring */}
          <Reveal className="lg:col-span-2">
            <div className="surface flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center shadow-card">
              <div className="relative h-[150px] w-[150px]">
                <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                  <circle cx="70" cy="70" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
                  <circle
                    cx="70"
                    cy="70"
                    r={R}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${dash} ${C}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Counter to={lc.totalSolved} className="font-display text-4xl font-bold tracking-tight text-white" />
                  <span className="text-xs font-medium uppercase tracking-widest text-slate-500">solved</span>
                </div>
              </div>
              <p className="mt-5 text-sm text-slate-400">
                of {lc.totalProblems.toLocaleString('en-US')} problems · global rank{' '}
                <span className="font-mono font-semibold text-amber-300">#{lc.globalRank.toLocaleString('en-US')}</span>
              </p>
              <p className="mt-1 font-mono text-xs text-slate-600">{pct}% of the problem set</p>
            </div>
          </Reveal>

          {/* Difficulty + language bars */}
          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="surface h-full rounded-3xl p-7 shadow-card sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">By difficulty</h3>
              <div className="mt-5 space-y-5">
                {lc.difficulty.map((d) => (
                  <Bar
                    key={d.label}
                    label={d.label}
                    valueText={`${d.solved} / ${d.total.toLocaleString('en-US')}`}
                    pct={(d.solved / d.total) * 100}
                    barClass={d.barClass}
                  />
                ))}
              </div>
              <h3 className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Problems by language
              </h3>
              <div className="mt-5 space-y-5">
                {lc.languages.map((l) => (
                  <Bar
                    key={l.name}
                    label={l.name}
                    valueText={`${l.count.toLocaleString('en-US')} solved`}
                    pct={(l.count / lc.languages[0].count) * 100}
                    barClass="bg-gradient-to-r from-amber-500 to-amber-300"
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Contest */}
          <Reveal>
            <div className="surface h-full rounded-3xl p-7 shadow-card">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contest rating</h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                  <Medal className="h-3.5 w-3.5" /> {lc.contest.badge}
                </span>
              </div>
              <p className="mt-4 font-display text-4xl font-bold tracking-tight text-white">
                <Counter to={lc.contest.rating} />
              </p>
              <p className="mt-1.5 text-sm text-slate-400">
                Top <span className="font-semibold text-amber-300">{lc.contest.topPercent}</span> · ranked{' '}
                {lc.contest.globalRanking.toLocaleString('en-US')} of {lc.contest.totalParticipants.toLocaleString('en-US')}
              </p>
              <ContestSparkline />
              <p className="mt-2 text-xs text-slate-500">
                {lc.contest.attended} contests attended · latest: {lc.contest.latest} ({lc.contest.rating.toLocaleString('en-US')})
              </p>
            </div>
          </Reveal>

          {/* Consistency */}
          <Reveal delay={0.08}>
            <div className="surface h-full rounded-3xl p-7 shadow-card">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Consistency</h3>
              <div className="mt-5 grid grid-cols-3 gap-4 text-center">
                <div>
                  <Flame className="mx-auto h-5 w-5 text-orange-400" />
                  <p className="mt-2 font-display text-2xl font-bold text-white">
                    <Counter to={lc.consistency.maxStreak} />
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wide text-slate-500">day max streak</p>
                </div>
                <div>
                  <CalendarDays className="mx-auto h-5 w-5 text-emerald-400" />
                  <p className="mt-2 font-display text-2xl font-bold text-white">
                    <Counter to={lc.consistency.activeDays} />
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wide text-slate-500">active days</p>
                </div>
                <div>
                  <Award className="mx-auto h-5 w-5 text-amber-300" />
                  <p className="mt-2 font-display text-2xl font-bold text-white">
                    <Counter to={lc.consistency.badges} />
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wide text-slate-500">badges earned</p>
                </div>
              </div>
              <div className="mt-6 border-t border-white/[0.07] pt-5 text-sm leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-200">
                  <Counter to={lc.consistency.submissionsPastYear} /> submissions
                </span>{' '}
                in the past year. Badges include the 100-day, 200-day and Annual 2026 awards — this is a daily habit, not a weekend binge.
              </div>
            </div>
          </Reveal>

          {/* Top skills */}
          <Reveal delay={0.16}>
            <div className="surface h-full rounded-3xl p-7 shadow-card">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Most-practised topics
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {lc.topSkills.map((s) => (
                  <li
                    key={s.name}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200"
                  >
                    {s.name} <span className="ml-1 font-mono text-amber-300/90">×{s.count}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-slate-500">
                Arrays, hashing, strings and DP dominate — the exact toolkit behind the contest rating on the left.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6">
          <div className="surface flex flex-col gap-5 rounded-3xl p-6 shadow-card sm:p-7 md:flex-row md:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-bold text-white">Also solving on TakeUForward</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                DSA sheet progress:{' '}
                <span className="font-semibold text-emerald-300">
                  {lc.takeuforward.dsaSolved} / {lc.takeuforward.dsaTotal}
                </span>{' '}
                problems (Basic {lc.takeuforward.basic} · Core {lc.takeuforward.core} · Pro {lc.takeuforward.pro}) ·{' '}
                {lc.takeuforward.bestStreak}-day best streak · {lc.takeuforward.activeDays} active days ·{' '}
                {lc.takeuforward.contributions.toLocaleString('en-US')} contributions in 12 months. My TastyBite
                project write-up lives there too.
              </p>
            </div>
            <a
              href={lc.takeuforward.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition-all hover:bg-emerald-400/20 active:scale-[0.98]"
            >
              takeuforward.org/subha035 <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-8 flex flex-wrap gap-3">
          <a
            href={lc.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-ink-950 transition-all hover:bg-amber-300 active:scale-[0.98]"
          >
            View LeetCode profile <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={lc.solutionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 transition-all hover:border-amber-400/40 active:scale-[0.98]"
          >
            <Github className="h-4 w-4" /> Java solutions repo
          </a>
        </Reveal>
      </div>
    </section>
  );
}
