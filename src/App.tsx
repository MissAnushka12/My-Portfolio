import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationGoalsSection } from './components/EducationGoalsSection';
import { HeroSection } from './components/HeroSection';
import { MouseGlow } from './components/MouseGlow';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE } from './data/portfolio';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06070d] text-[#eef1f8]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#3b82f6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <MouseGlow />
        <Navbar />

        <main id="main-content" className="relative">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationGoalsSection />
          <ContactSection />
        </main>

        <footer className="relative z-10 border-t border-white/[0.08] bg-[#05060b]">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-center sm:flex-row sm:text-left lg:px-8">
            <p className="text-sm text-[#a1abc7]">{PROFILE.footerLine}</p>
            <div className="flex items-center gap-6 text-xs text-[#808ba8]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#eef1f8]"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#eef1f8]"
              >
                LinkedIn
              </a>
              <a href="#top" className="transition-colors hover:text-[#eef1f8]">
                Back to top
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
