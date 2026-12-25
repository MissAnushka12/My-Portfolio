import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { isSafeExternalUrl } from '../utils/portfolioLogic';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const hasSafeLink = project?.linkHref && isSafeExternalUrl(project.linkHref);

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
      className="m-auto w-[min(680px,92vw)] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0f1e] p-0 text-[#eef1f8] shadow-2xl"
    >
      {project && (
        <div>
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0a0d1a]">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0b0f1e] via-[#0b0f1e]/30 to-transparent"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#06070d]/85 text-[#eef1f8] transition-colors hover:bg-[#06070d]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-xs text-[#a1abc7]">
              <span className="font-mono tabular-nums text-[#60a5fa]">{project.index}</span>
              <span aria-hidden="true" className="mx-2 text-white/25">
                ·
              </span>
              <span>{project.status}</span>
            </p>

            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#eef1f8] sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#c4b5fd]">{project.subtitle}</p>

            <p className="mt-5 text-sm leading-relaxed text-[#cbd5e1] sm:text-[15px]">
              {project.details}
            </p>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <h4 className="text-xs font-semibold tracking-wide text-[#eef1f8]">
                Current Focus
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#a1abc7]">
                {project.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60a5fa]"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <p className="text-xs text-[#808ba8]">{project.stack.join(' · ')}</p>

              <div className="flex items-center gap-3">
                {hasSafeLink && project.linkHref && (
                  <a
                    href={project.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#3b82f6] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2563eb]"
                  >
                    {project.linkLabel ?? 'Open Link'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#eef1f8] whitespace-nowrap transition-colors hover:bg-white/[0.06]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
