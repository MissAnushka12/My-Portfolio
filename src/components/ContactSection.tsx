import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoHref,
  isPlaceholderEmail,
  validateContactDraft,
  type ContactDraft,
} from '../utils/portfolioLogic';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState<ContactDraft>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactDraft, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const emailIsPlaceholder = isPlaceholderEmail(PROFILE.email);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactDraft(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    const href = buildMailtoHref(PROFILE.email, draft);
    setPreparedMailto(href);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28"
    >
      <div className="section-glow-divider mb-20" aria-hidden="true" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p className="font-mono text-xs tabular-nums text-[#60a5fa]">06. Contact</p>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#eef1f8] sm:text-4xl"
          >
            Let&apos;s connect and build together.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#a1abc7]">
            Whether you&apos;d like to talk about software engineering, open source, student
            collaboration, or learning opportunities, feel free to reach out.
          </p>

          <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-7">
            {/* Email */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0d1122] px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#60a5fa]" />
                <div className="min-w-0">
                  <p className="text-xs text-[#808ba8]">Email</p>
                  <p className="truncate font-mono text-sm text-[#eef1f8]">{PROFILE.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#cbd5e1] whitespace-nowrap transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#93c5fd]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            {emailIsPlaceholder && (
              <p className="px-1 text-xs text-[#808ba8]">
                Placeholder email—update <code className="font-mono text-[#a1abc7]">PROFILE.email</code> in{' '}
                <code className="font-mono text-[#a1abc7]">src/data/portfolio.ts</code> with your real address.
              </p>
            )}

            {/* GitHub */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[58px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0d1122] px-4 py-3.5 transition-colors hover:border-white/[0.2] hover:bg-[#11172d]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Github className="h-4 w-4 shrink-0 text-[#60a5fa]" />
                <div className="min-w-0">
                  <p className="text-xs text-[#808ba8]">GitHub</p>
                  <p className="truncate text-sm font-medium text-[#eef1f8]">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#808ba8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[58px] items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0d1122] px-4 py-3.5 transition-colors hover:border-white/[0.2] hover:bg-[#11172d]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Linkedin className="h-4 w-4 shrink-0 text-[#c4b5fd]" />
                <div className="min-w-0">
                  <p className="text-xs text-[#808ba8]">LinkedIn</p>
                  <p className="truncate text-sm font-medium text-[#eef1f8]">
                    in/{PROFILE.linkedinHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#808ba8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/[0.09] bg-[#0d1122] p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-[#eef1f8]">
              Draft a quick message
            </h3>
            <p className="mt-1.5 text-xs text-[#808ba8]">
              Validates your message locally and prepares an email link ready to send from your mail app.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[#cbd5e1]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={draft.name}
                  onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Riya Verma"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="min-h-[44px] w-full rounded-lg border border-white/[0.12] bg-[#080b16] px-3.5 py-2.5 text-sm text-[#eef1f8] placeholder:text-[#64708f] focus:border-[#60a5fa] focus:outline-none"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[#cbd5e1]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={draft.email}
                  onChange={(e) => setDraft((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="min-h-[44px] w-full rounded-lg border border-white/[0.12] bg-[#080b16] px-3.5 py-2.5 text-sm text-[#eef1f8] placeholder:text-[#64708f] focus:border-[#60a5fa] focus:outline-none"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[#cbd5e1]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={draft.message}
                onChange={(e) => setDraft((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Hi Anushka, I'd love to connect about..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full rounded-lg border border-white/[0.12] bg-[#080b16] px-3.5 py-2.5 text-sm text-[#eef1f8] placeholder:text-[#64708f] focus:border-[#60a5fa] focus:outline-none"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3b82f6] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2563eb]"
              >
                <Send className="h-4 w-4" />
                Prepare Email
              </button>

              {preparedMailto && (
                <a
                  href={preparedMailto}
                  data-testid="open-prepared-email"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#93c5fd] underline underline-offset-4 hover:text-white"
                >
                  Open in Mail App
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            {preparedMailto && (
              <p
                role="status"
                className="mt-4 text-xs text-[#a1abc7]"
              >
                Your message draft is ready. Click &ldquo;Open in Mail App&rdquo; to send it.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
