import React from 'react';
import { ArrowUp, Code2, Github, GraduationCap, Linkedin } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const nav = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'LeetCode', href: '#leetcode' },
  { label: 'GitHub', href: '#github' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink-900/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 via-indigo-500 to-sky-400 font-display text-sm font-bold text-white">
              SG
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-bold text-white">{personalDetails.name}</span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">{personalDetails.role}</span>
            </span>
          </a>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400" aria-label="Footer">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={personalDetails.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition-colors hover:text-white">
              <Github className="h-4 w-4" />
            </a>
            <a href={personalDetails.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition-colors hover:text-sky-400">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={personalDetails.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition-colors hover:text-amber-400">
              <Code2 className="h-4 w-4" />
            </a>
            <a href={personalDetails.socials.takeuforward} target="_blank" rel="noopener noreferrer" aria-label="TakeUForward" className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition-colors hover:text-emerald-300">
              <GraduationCap className="h-4 w-4" />
            </a>
            <a href="#home" aria-label="Back to top" className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-brand-400/40 hover:text-brand-300">
              <ArrowUp className="h-3.5 w-3.5" /> Top
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {personalDetails.name} · {personalDetails.location}</p>
          <p className="font-mono">Stats verified Dec 2026 · Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
