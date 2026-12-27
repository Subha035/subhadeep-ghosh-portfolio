import React from 'react';
import { Award, BadgeCheck } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';
import { Reveal, SectionHeading } from './ui';

export default function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education & credentials"
          title="Education, then deliberate practice"
          description="Formal CS education followed by structured training — and a daily problem-solving regimen that's still running."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {educationData.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 0.08}>
              <article className="surface surface-hover h-full rounded-3xl p-7 shadow-card sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <span className="font-mono text-xs text-slate-500">{edu.duration}</span>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    {edu.score}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{edu.degree}</h3>
                <p className="mt-1.5 font-medium text-brand-300">{edu.institution}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{edu.details}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            <Award className="h-4 w-4 text-brand-300" /> Certifications & training
          </h3>
        </Reveal>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certificationsData.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.06}>
              <article className="surface surface-hover h-full rounded-2xl p-6 shadow-card">
                <BadgeCheck className="h-6 w-6 text-brand-400" />
                <h4 className="mt-4 font-display text-base font-bold leading-snug text-white">{cert.title}</h4>
                <p className="mt-1.5 text-sm font-medium text-brand-300">{cert.provider}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-slate-500">{cert.meta}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{cert.description}</p>
                {cert.roll && (
                  <p className="mt-4 break-all rounded-lg border border-white/[0.07] bg-ink-900 px-3 py-2 font-mono text-[11px] text-slate-400">
                    Roll · {cert.roll}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
