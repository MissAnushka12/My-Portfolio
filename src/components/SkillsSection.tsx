import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../data/portfolio';
import {
  countSkillsByLevel,
  filterSkillsByLevel,
  type SkillFilter,
} from '../utils/portfolioLogic';
import { TiltCard } from './TiltCard';

const FILTER_OPTIONS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'comfortable', label: 'Comfortable With' },
  { id: 'learning', label: 'Currently Learning' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const counts = useMemo(() => countSkillsByLevel(SKILLS), []);
  const visibleSkills = useMemo(
    () => filterSkillsByLevel(SKILLS, activeFilter),
    [activeFilter],
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28"
    >
      <div className="section-glow-divider mb-20" aria-hidden="true" />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs tabular-nums text-[#60a5fa]">02. Technical Skills</p>
          <h2
            id="skills-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#eef1f8] sm:text-4xl"
          >
            Tools I work with and study.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a1abc7]">
            Grouped honestly by my current stage—separating fundamentals I am comfortable using
            from technologies I am actively learning.
          </p>
        </div>

        {/* Interactive segmented filter tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by experience stage"
          className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0c1020] p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            const count = counts[option.id];
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#3b82f6] text-white'
                    : 'text-[#a1abc7] hover:bg-white/[0.05] hover:text-[#eef1f8]'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-white/85' : 'text-[#808ba8]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        data-testid="skills-grid"
      >
        {visibleSkills.map((skill, idx) => {
          const isComfortable = skill.level === 'comfortable';
          return (
            <motion.article
              key={skill.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="group h-full"
            >
              <TiltCard
                maxTilt={5}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0d1122] p-6 transition-colors duration-200 hover:border-white/[0.18] hover:bg-[#11172d]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#808ba8]">{skill.area}</span>
                    <span
                      className={`font-medium ${
                        isComfortable ? 'text-[#93c5fd]' : 'text-[#c4b5fd]'
                      }`}
                    >
                      {isComfortable ? 'Comfortable' : 'Learning'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#eef1f8]">
                    {skill.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1abc7]">
                    {skill.note}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className={`mt-6 h-px w-full ${
                    isComfortable
                      ? 'bg-gradient-to-r from-[#3b82f6]/50 via-[#3b82f6]/15 to-transparent'
                      : 'bg-gradient-to-r from-[#8b5cf6]/50 via-[#8b5cf6]/15 to-transparent'
                  }`}
                />
              </TiltCard>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
