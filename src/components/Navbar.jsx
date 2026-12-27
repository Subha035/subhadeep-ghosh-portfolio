import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Code2, GraduationCap, Menu, X, ArrowUpRight } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { cn } from '../utils/cn';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'LeetCode', href: '#leetcode' },
  { label: 'GitHub', href: '#github' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

const socials = [
  { label: 'GitHub', href: personalDetails.socials.github, Icon: Github, hover: 'hover:text-white' },
  { label: 'LinkedIn', href: personalDetails.socials.linkedin, Icon: Linkedin, hover: 'hover:text-sky-400' },
  { label: 'LeetCode', href: personalDetails.socials.leetcode, Icon: Code2, hover: 'hover:text-amber-400' },
  { label: 'TakeUForward', href: personalDetails.socials.takeuforward, Icon: GraduationCap, hover: 'hover:text-emerald-300' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'border-b border-white/10 bg-ink-950/85 backdrop-blur-xl' : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <a href="#home" className="group flex items-center gap-3" aria-label="Subhadeep Ghosh — home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 via-indigo-500 to-sky-400 font-display text-sm font-bold text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
            SG
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-bold tracking-tight text-white">
              {personalDetails.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-slate-500 sm:block">
              Full-Stack &amp; AI Engineer
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1 lg:flex">
            {socials.map(({ label, href, Icon, hover }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={cn('rounded-lg p-2 text-slate-400 transition-colors', hover)}
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-95 sm:inline-flex"
          >
            Let&rsquo;s talk <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-ink-950/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3 font-medium text-slate-200 last:border-b-0 hover:text-brand-300"
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-4">
              <a href="#contact" onClick={() => setOpen(false)} className="rounded-lg bg-gradient-to-r from-brand-600 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white">
                Let&rsquo;s talk
              </a>
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-lg border border-white/10 p-2.5 text-slate-300 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
