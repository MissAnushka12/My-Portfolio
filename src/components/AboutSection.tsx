import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28"
    >
      <div className="section-glow-divider mb-20" aria-hidden="true" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4"
        >
          <p className="font-mono text-xs tabular-nums text-[#60a5fa]">01. About</p>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#eef1f8] sm:text-4xl"
          >
            Curiosity turned into code.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#808ba8]">
            {PROFILE.location}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8"
        >
          <div className="space-y-5 text-[16px] leading-[1.75] text-[#cbd5e1]">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 border-t border-white/[0.08] pt-8">
            <h3 className="text-sm font-semibold text-[#eef1f8]">Core Areas of Interest</h3>
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE.interests.map((interest, idx) => (
                <div key={interest} className="flex items-baseline gap-3">
                  <dt className="font-mono text-xs tabular-nums text-[#808ba8]">
                    {String(idx + 1).padStart(2, '0')}
                  </dt>
                  <dd className="text-sm font-medium text-[#eef1f8]">{interest}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
