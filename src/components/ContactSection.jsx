import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin, Code2, GraduationCap } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { Reveal, SectionHeading } from './ui';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Open the visitor's own mail client with a pre-filled message.
    // No backend involved, and nothing is silently dropped: the success
    // state tells the visitor to press Send in their mail app.
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:${personalDetails.email}?subject=${subject}&body=${body}`;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      // Intentionally keep the typed text: if no mail app opened, the
      // visitor can retry without retyping everything.
    }, 600);
  };

  const contactRows = [
    { Icon: Mail, label: 'Email me at', value: personalDetails.email, href: personalDetails.socials.email },
    { Icon: Phone, label: 'Call / WhatsApp', value: personalDetails.phone, href: `tel:${personalDetails.phone.replace(/\s/g, '')}` },
    { Icon: MapPin, label: 'Based in', value: personalDetails.location, href: null },
  ];

  const socialButtons = [
    { label: 'GitHub', href: personalDetails.socials.github, Icon: Github, className: 'hover:border-purple-400/50 hover:text-purple-300' },
    { label: 'LinkedIn', href: personalDetails.socials.linkedin, Icon: Linkedin, className: 'hover:border-sky-400/50 hover:text-sky-300' },
    { label: 'LeetCode', href: personalDetails.socials.leetcode, Icon: Code2, className: 'hover:border-amber-400/50 hover:text-amber-300' },
    { label: 'TakeUForward', href: personalDetails.socials.takeuforward, Icon: GraduationCap, className: 'hover:border-emerald-400/50 hover:text-emerald-300' },
  ];

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-ink-900/80 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-brand-400';

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something solid"
          description="I'm actively looking for full-stack / backend roles (Java, Spring Boot) and applied-AI projects — in Bangalore or remote. The fastest way to reach me is email or LinkedIn."
        />

        <Reveal>
          <div className="surface relative overflow-hidden rounded-3xl shadow-card">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-sky-400 to-emerald-400" aria-hidden="true" />
            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12">
              {/* Direct contact details */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {personalDetails.availability}
                </span>
                <ul className="mt-7 space-y-5">
                  {contactRows.map(({ Icon, label, value, href }) => {
                    const inner = (
                      <>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-brand-300">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-[11px] font-semibold uppercase tracking-widest text-slate-500">{label}</span>
                          <span className="mt-0.5 block text-sm font-medium text-slate-100">{value}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={label}>
                        {href ? (
                          <a href={href} className="group flex items-center gap-3.5 transition-colors hover:[&>span:first-child]:border-brand-400/40">
                            {inner}
                          </a>
                        ) : (
                          <div className="flex items-center gap-3.5">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2.5 border-t border-white/[0.07] pt-7">
                  {socialButtons.map(({ label, href, Icon, className }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition-all active:scale-[0.98] ${className}`}
                    >
                      <Icon className="h-4 w-4" /> {label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Form (opens the visitor's mail app — honest, backend-free) */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-8 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">Opening your email app…</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                      Your mail app should now be open with your message pre-filled to{' '}
                      <span className="font-mono text-slate-200">{personalDetails.email}</span> — just press{' '}
                      <span className="font-semibold text-white">Send</span> there to deliver it. If nothing opened, please
                      email me directly at the address on the left.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition-all hover:bg-emerald-400/20 active:scale-[0.98]"
                    >
                      Write another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-slate-500">
                          Your name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Jane Smith"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-slate-500">
                          Your email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="jane@company.com"
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-slate-500">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows="5"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Hi Subhadeep — I'm reaching out about…"
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-70 sm:w-auto"
                    >
                      <Send className="h-4 w-4" /> {submitting ? 'Opening email app…' : 'Send via your email app'}
                    </button>
                    <p className="text-xs leading-relaxed text-slate-500">
                      This opens your own mail app with the message pre-filled — nothing is sent or stored by this website
                      until you press Send there.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
