import React from 'react';
import { GraduationCap, MapPin, Code2, Layers, Sparkles, Rocket } from 'lucide-react';
import { personalDetails, educationData } from '../data/portfolioData';
import { Reveal, SectionHeading } from './ui';

const facts = [
  {
    Icon: MapPin,
    label: 'Location',
    value: personalDetails.location,
  },
  {
    Icon: GraduationCap,
    label: 'Education',
    value: `${educationData[0].degree.replace(' in Computer Science & Engineering', '')} — ${educationData[0].institution} (${educationData[0].duration})`,
  },
  {
    Icon: Code2,
    label: 'Primary language',
    value: 'Java — 1,082 LeetCode problems solved',
  },
  {
    Icon: Layers,
    label: 'Core focus',
    value: 'Spring Boot backends, REST APIs, applied GenAI',
  },
  {
    Icon: Rocket,
    label: 'Latest build',
    value: 'SmartDocs Invoice Verifier — live Dec 2026',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About me"
          title="Backend-first engineer, AI-curious builder"
          description="A quick, honest summary — every number below links to a live profile you can verify."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-400">
              {personalDetails.about.map((para, i) => (
                <p key={i} className={i === 0 ? 'text-slate-300' : undefined}>
                  {para}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Java', 'Spring Boot', 'React', 'TypeScript', 'Gemini API', 'MySQL', 'Firebase', 'Docker'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="surface rounded-3xl p-7 shadow-card">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
                <Sparkles className="h-4 w-4" /> At a glance
              </p>
              <dl className="mt-6 divide-y divide-white/[0.06]">
                {facts.map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-brand-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <dt className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">{label}</dt>
                      <dd className="mt-0.5 text-sm font-medium leading-snug text-slate-100">{value}</dd>
                    </span>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
