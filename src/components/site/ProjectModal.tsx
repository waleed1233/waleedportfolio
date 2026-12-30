import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import type { Project } from "@/data/showcase";
import { EASE } from "./motion-kit";

export function ProjectModal({
  project,
  links,
}: {
  project: Project;
  links: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const total = project.media.length;
  const shot = project.media[index]!;
  const accent = `var(--tone-${project.tone})`;
  const go = (step: number) => setIndex((i) => (i + step + total) % total);

  // slideshow: waits while the mouse is over the pictures
  useEffect(() => {
    if (paused || reduced || total < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % total), 3500);
    return () => clearTimeout(t);
  }, [index, paused, reduced, total]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: EASE },
  });
  const arrow =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full border bg-black/60 p-2 text-white hover:bg-black";

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-background/85 backdrop-blur-md" />
      <Dialog.Content
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="relative max-h-[90vh] overflow-y-auto rounded-3xl border lg:grid lg:grid-cols-[1.05fr_1fr]"
          style={{
            background: "var(--surface)",
            boxShadow: `0 0 90px -30px ${accent}`,
          }}
        >
          <Dialog.Close
            aria-label="Close"
            className="absolute right-4 top-4 z-20 rounded-full border bg-black/50 p-2 text-white transition-transform hover:rotate-90"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          {/* pictures */}
          <div
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            className="flex flex-col justify-center p-5"
            style={{
              background: `radial-gradient(circle at 50% 40%, color-mix(in oklab, ${accent} 30%, transparent), transparent 70%)`,
            }}
          >
            <div className="relative flex h-[26rem] items-center justify-center lg:h-[30rem]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={shot.src}
                  src={shot.src}
                  alt={`${project.title} screenshot ${index + 1}`}
                  initial={{ opacity: 0, x: 60, rotateY: 25 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -60, rotateY: -25 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  style={{ transformPerspective: 900 }}
                  className="max-h-full max-w-full rounded-2xl border-4 border-neutral-800 shadow-2xl"
                />
              </AnimatePresence>
              {total > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() => go(-1)}
                    className={`${arrow} left-0`}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => go(1)}
                    className={`${arrow} right-0`}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <div className="mt-4 flex justify-center gap-2 overflow-x-auto py-1">
              {project.media.map((m, i) => (
                <button
                  key={m.src}
                  type="button"
                  aria-label={`Show screenshot ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${m.portrait ? "w-10" : "w-24"} ${i === index ? "scale-110" : "opacity-50 hover:opacity-100"}`}
                  style={{ borderColor: i === index ? accent : "transparent" }}
                >
                  <img
                    src={m.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* details */}
          <div className="p-6 sm:p-8">
            <motion.p
              {...rise(0.1)}
              className="mono-label pr-10"
              style={{ color: accent }}
            >
              {project.kicker}
            </motion.p>
            <motion.div {...rise(0.15)}>
              <Dialog.Title className="display mt-3 text-3xl sm:text-4xl">
                {project.title}
              </Dialog.Title>
              <p className="mt-2 text-xs text-muted-foreground">
                {project.role}
              </p>
              <Dialog.Description className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </Dialog.Description>
            </motion.div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {project.features.map((f, i) => (
                <motion.li
                  key={f}
                  {...rise(0.25 + i * 0.06)}
                  className="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs transition-colors hover:bg-white/5"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      background: accent,
                      boxShadow: `0 0 10px ${accent}`,
                    }}
                  />
                  {f}
                </motion.li>
              ))}
            </ul>
            <motion.div {...rise(0.6)}>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-3 py-1 text-[11px]"
                    style={{
                      background: `color-mix(in oklab, ${accent} 14%, transparent)`,
                      color: accent,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t pt-5">{links}</div>
            </motion.div>
          </div>
        </motion.div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
