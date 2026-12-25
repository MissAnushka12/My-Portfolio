import { motion } from 'framer-motion';
import { EDUCATION, GOALS } from '../data/portfolio';

export function EducationGoalsSection() {
  return (
    <>
      <section
        id="education"
        aria-labelledby="education-heading"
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
            <p className="font-mono text-xs tabular-nums text-[#60a5fa]">04. Education</p>
            <h2
              id="education-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#eef1f8] sm:text-4xl"
            >
              Academic foundation.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="rounded-2xl border border-white/[0.09] bg-[#0d1122] p-7 sm:p-9">
              <p className="text-xs text-[#a1abc7]">
                <span>{EDUCATION.location}</span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#93c5fd]">
                  Expected Graduation: {EDUCATION.expectedGraduation}
                </span>
              </p>

              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#eef1f8] sm:text-3xl">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-base font-medium text-[#c4b5fd]">
                {EDUCATION.institution}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#cbd5e1] sm:text-[15px]">
                {EDUCATION.description}
              </p>

              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <p className="text-xs font-semibold text-[#eef1f8]">Core Study Focus</p>
                <p className="mt-2.5 text-sm text-[#a1abc7]">
                  {EDUCATION.courseworkFocus.join('  ·  ')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="goals"
        aria-labelledby="goals-heading"
        className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28"
      >
        <div className="section-glow-divider mb-20" aria-hidden="true" />

        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums text-[#60a5fa]">05. Goals &amp; Roadmap</p>
          <h2
            id="goals-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#eef1f8] sm:text-4xl"
          >
            Toward open source, GSoC 2027, and software engineering.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a1abc7]">
            A clear, steady path built around fundamentals, community contributions, and real
            engineering practice.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
          {GOALS.map((goal, idx) => (
            <motion.li
              key={goal.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-white/[0.1] pt-6"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono tabular-nums text-[#60a5fa]">{goal.step}</span>
                <span
                  className={`font-mono tabular-nums ${
                    goal.id === 'gsoc' ? 'text-[#c4b5fd]' : 'text-[#808ba8]'
                  }`}
                >
                  {goal.timeframe}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#eef1f8]">
                {goal.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a1abc7]">
                {goal.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </section>
    </>
  );
}
