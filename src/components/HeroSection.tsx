import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroScene } from './HeroScene';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-screen w-full items-start overflow-hidden bg-[#06070d] pt-28 pb-20 sm:pt-32 lg:items-center lg:pt-20 lg:pb-16"
    >
      {/* Interactive Three.js 3D astrolabe sculpture & starfield */}
      <HeroScene />

      {/* Subtle vignette for text legibility while keeping 3D sculpture vivid */}
      <div
        aria-hidden="true"
        className="hero-vignette pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[56%] bg-gradient-to-b from-[#06070d]/92 via-[#06070d]/72 to-transparent lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[2] hidden bg-gradient-to-r from-[#06070d]/95 via-[#06070d]/76 to-transparent lg:block lg:w-[58%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#06070d] to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="mb-5 text-xs font-medium tracking-wide text-[#93c5fd]"
          >
            {PROFILE.college}
            <span aria-hidden="true" className="mx-2 text-white/30">
              ·
            </span>
            <span className="font-mono tabular-nums text-[#a1abc7]">
              Class of {PROFILE.graduationYear}
            </span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-display text-[clamp(2.75rem,5.4vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#eef1f8]"
          >
            {PROFILE.greeting}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mt-4 text-base font-medium text-[#c4b5fd] sm:text-lg"
          >
            {PROFILE.roleLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[#b4bed6] sm:text-[17px]"
          >
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#2563eb]"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[#eef1f8] whitespace-nowrap transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08]"
            >
              Let&apos;s Connect
            </a>
          </motion.div>
        </div>

        {/* Spacer column framing the 3D sculpture on desktop */}
        <div className="hidden lg:col-span-6 lg:block lg:h-[460px]" aria-hidden="true" />
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs text-[#808ba8] transition-colors hover:text-[#eef1f8] sm:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}
