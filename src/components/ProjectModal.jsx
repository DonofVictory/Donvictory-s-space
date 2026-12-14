import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight, Github } from "lucide-react";
import { lockScroll } from "../lib/smoothScroll";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const previouslyFocused = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    lockScroll(true);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[150] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-fg/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] border border-line bg-raised sm:rounded-[28px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="cursor-target absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-canvas/90 text-fg shadow-sm backdrop-blur transition-colors hover:bg-canvas"
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="overflow-y-auto overscroll-contain" data-lenis-prevent>
              <div className="p-3">
                <div className="aspect-[16/9] overflow-hidden rounded-[20px] bg-canvas">
                  <img src={project.image} alt={`Screenshot of ${project.title}`} className="h-full w-full object-cover object-top" />
                </div>
              </div>

              <div className="space-y-6 px-6 pb-8 pt-5 sm:px-10 sm:pb-10">
                <div className="space-y-3">
                  <h2 id="modal-title" className="heading text-4xl text-fg sm:text-5xl">
                    {project.title}
                  </h2>
                  {project.role && <p className="text-muted">{project.role}</p>}
                </div>

                <p className="max-w-[65ch] text-lg leading-relaxed text-fg">{project.desc}</p>

                <p className="text-sm text-subtle">Built with {project.tags.join(", ")}</p>

                {(project.live || project.code) && (
                  <div className="flex flex-wrap gap-3 border-t border-line pt-6">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid cursor-target">
                        Visit live site <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                    {project.code && (
                      <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost cursor-target">
                        <Github size={16} aria-hidden="true" /> View code on GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
