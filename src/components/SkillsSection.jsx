import React from 'react';
import { Code2, Server, MonitorSmartphone, Sparkles, Database, Wrench } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { Reveal, SectionHeading } from './ui';

const iconMap = { Code2, Server, MonitorSmartphone, Sparkles, Database, Wrench };

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills & stack"
          title="Stack, with receipts"
          description="No invented proficiency percentages — each skill is tied to the project or profile where it's actually demonstrated."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((group, gi) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <Reveal key={group.title} delay={(gi % 3) * 0.08}>
                <div className="surface surface-hover h-full rounded-3xl p-7 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-400/25 bg-brand-500/10 text-brand-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">{group.title}</h3>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
