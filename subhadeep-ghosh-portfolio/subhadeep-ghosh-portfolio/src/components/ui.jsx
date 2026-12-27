import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '../utils/cn';

// Fade-and-rise reveal on scroll (respects the CSS reduced-motion override).
export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Consistent section header: mono eyebrow, display title, optional description.
export function SectionHeading({ eyebrow, title, description, accentClass = 'text-brand-300' }) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <div className={cn('flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em]', accentClass)}>
        <span className="h-px w-8 bg-current opacity-60" />
        {eyebrow}
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">{description}</p>}
    </Reveal>
  );
}

// Animated integer counter that runs once when scrolled into view.
export function Counter({ to, suffix = '', prefix = '', duration = 1400, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
