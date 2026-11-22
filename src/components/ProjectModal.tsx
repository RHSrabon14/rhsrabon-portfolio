import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, GitBranch, ExternalLink } from "lucide-react";
import type { Project } from "../data/projects";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [activeImg, setActiveImg] = useState(0);

  // Reset the active image every time a new project is opened
  useEffect(() => {
    setActiveImg(0);
  }, [project?.slug]);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (!project) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface max-w-3xl w-full rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto border border-white/10"
          >
            {/* ── Image Gallery ───────────────────────────── */}
            <div className="relative">
              <div className="aspect-video bg-black/40 overflow-hidden">
                {project.images && project.images.length > 0 ? (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={project.images[activeImg]}
                      src={project.images[activeImg]}
                      alt={`${project.name} screenshot ${activeImg + 1}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                ) : (
                  <div
                    role="img"
                    aria-label={`${project.name} preview`}
                    className="w-full h-full bg-gradient-to-br from-accent/30 via-surface to-black/40"
                  />
                )}
              </div>

              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black text-white transition z-10"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {/* Thumbnails */}
              {project.images && project.images.length > 1 && (
                <div className="absolute bottom-3 left-3 right-3 flex gap-2 overflow-x-auto pb-1">
                  {project.images.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setActiveImg(i)}
                      className={`flex-shrink-0 w-16 h-10 rounded-md overflow-hidden border-2 transition ${
                        i === activeImg
                          ? "border-accent"
                          : "border-white/20 hover:border-white/50"
                      }`}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── Content ─────────────────────────────────── */}
            <div className="p-8 space-y-6">
              <div>
                <h3 className="font-display text-3xl font-bold text-text">{project.name}</h3>
                <p className="text-accent mt-2">{project.tagline}</p>
              </div>

              <div>
                <h4 className="font-semibold text-text mb-2">Overview</h4>
                <p className="text-muted">{project.overview}</p>
              </div>

              <div>
                <h4 className="font-semibold text-text mb-2">Problem</h4>
                <p className="text-muted">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-semibold text-text mb-2">My Contribution</h4>
                <p className="text-muted">{project.contribution}</p>
              </div>

              <div>
                <h4 className="font-semibold text-text mb-2">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs rounded-full border border-white/20 text-text bg-white/5">{t}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-text mb-2">Key Features</h4>
                <ul className="text-muted space-y-1 list-disc pl-5">
                  {project.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-text transition">
                    <GitBranch size={16} /> GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent hover:bg-accent/80 text-white transition">
                    <ExternalLink size={16} /> Live
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}