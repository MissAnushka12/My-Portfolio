import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';
import { TiltCard } from './TiltCard';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28"
    >
      <div className="section-glow-divider mb-20" aria-hidden="true" />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tabular-nums text-[#60a5fa]">03. Projects</p>
          <h2
            id="projects-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#eef1f8] sm:text-4xl"
          >
            Selected work and what&apos;s next.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#a1abc7]">
          No invented metrics or finished claims—only real projects in progress and space for
          future builds.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => {
          const imageFailed = Boolean(failedImages[project.id]);
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group h-full"
            >
              <TiltCard
                maxTilt={6}
                className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-[#0d1122] transition-colors duration-200 ${
                  project.isPlaceholder
                    ? 'border-dashed border-white/[0.16] hover:border-white/[0.28]'
                    : 'border-white/[0.09] hover:border-white/[0.22]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0d1a]">
                  {!imageFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0f162e] via-[#0b0f20] to-[#1a1230] p-6 text-center">
                      <Layers className="h-7 w-7 text-[#60a5fa]/70" />
                      <span className="mt-2 font-display text-sm font-medium text-[#cbd5e1]">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0d1122] via-transparent to-transparent opacity-80"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-[#a1abc7]">
                    <span className="font-mono tabular-nums text-[#60a5fa]">
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-white/25">
                      ·
                    </span>
                    <span className={project.id === 'shopnest' ? 'text-[#c4b5fd]' : 'text-[#a1abc7]'}>
                      {project.status}
                    </span>
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#eef1f8]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#808ba8]">{project.subtitle}</p>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#a1abc7]">
                    {project.summary}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <p className="min-h-[2.25rem] text-xs leading-relaxed text-[#808ba8]">
                      {project.stack.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#93c5fd] transition-colors hover:text-white"
                    >
                      View {project.title} details
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
