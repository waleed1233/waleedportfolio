import { motion, useMotionValue, useSpring } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/showcase";
import { Reveal } from "./motion-kit";
import { ProjectModal } from "./ProjectModal";

function LinkButton({ href, label }: { href: string; label: string }) {
  const base =
    "inline-flex rounded-full border px-4 py-2 text-xs font-semibold";
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} hover:bg-secondary`}
    >
      {label}
    </a>
  ) : (
    <span
      aria-disabled="true"
      className={`${base} cursor-not-allowed text-muted-foreground opacity-60`}
    >
      {label}: coming soon
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  // A bare profile address is not a repository, so label it honestly.
  const profileOnly = /github\.com\/[^/]+\/?$/.test(project.githubUrl);
  return (
    <div className="flex flex-wrap gap-2">
      <LinkButton
        href={project.githubUrl}
        label={profileOnly ? "GitHub profile" : "View code on GitHub"}
      />
      <LinkButton href={project.demoUrl} label="Live demo" />
    </div>
  );
}

function Cover({ project }: { project: Project }) {
  const shots = project.media;

  // Web project: screenshot inside a laptop
  if (!shots[0]!.portrait) {
    return (
      <div className="w-full px-6 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105">
        <div className="rounded-t-2xl border-[10px] border-b-[14px] border-neutral-800 bg-neutral-800">
          <img
            src={shots[0]!.src}
            alt=""
            loading="lazy"
            className="w-full rounded-sm"
          />
        </div>
        <div className="-mx-4 h-3 rounded-b-xl bg-gradient-to-b from-neutral-400 to-neutral-600" />
      </div>
    );
  }

  // Mobile app: three phones that fan out when you hover
  const phone =
    "rounded-[1.4rem] border-[5px] border-neutral-800 bg-neutral-800 shadow-2xl transition-transform duration-500";
  const places = [
    "w-[30%] -mr-4 origin-bottom group-hover:-rotate-[10deg] group-hover:-translate-x-4",
    "relative z-[1] w-[38%] group-hover:-translate-y-3",
    "w-[30%] -ml-4 origin-bottom group-hover:rotate-[10deg] group-hover:translate-x-4",
  ];
  return (
    <div className="flex w-full items-end justify-center px-4 pt-4">
      {[shots[1], shots[0], shots[2]].map((shot, i) =>
        shot ? (
          <img
            key={shot.src}
            src={shot.src}
            alt=""
            loading="lazy"
            className={`${phone} ${places[i]}`}
          />
        ) : null,
      )}
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const accent = `var(--tone-${project.tone})`;
  const cut =
    "polygon(0 0, 100% 0, 100% calc(100% - 90px), calc(100% - 70px) 100%, 0 100%)";
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });

  // tilt towards the mouse and move the light with it
  function move(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
    tiltX.set((0.5 - y / box.height) * 7);
    tiltY.set((x / box.width - 0.5) * 7);
  }

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={() => {
        tiltX.set(0);
        tiltY.set(0);
      }}
      whileHover={{ y: -10 }}
      className="group h-full"
      style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000 }}
    >
      <div
        className="relative h-full overflow-hidden rounded-3xl p-[2px]"
        style={{ clipPath: cut }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{ background: accent }}
        />
        {/* light running around the border */}
        <motion.div
          className="absolute left-1/2 top-1/2 aspect-square w-[250%]"
          style={{
            x: "-50%",
            y: "-50%",
            background:
              "conic-gradient(transparent 0 75%, white 88%, transparent 100%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />

        <div
          className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-2px)]"
          style={{ background: "var(--surface)", clipPath: cut }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(380px circle at var(--x) var(--y), color-mix(in oklab, ${accent} 22%, transparent), transparent 70%)`,
            }}
          />
          {/* makes the whole card clickable */}
          <button
            type="button"
            onClick={onOpen}
            data-cursor
            aria-label={`Open ${project.title}`}
            className="absolute inset-0 z-10"
          />

          <div className="relative p-7">
            <div className="flex items-start justify-between gap-4">
              <span
                className="rounded-full border px-3 py-1 font-mono text-[11px]"
                style={{
                  color: accent,
                  borderColor: `color-mix(in oklab, ${accent} 45%, transparent)`,
                }}
              >
                {project.kicker}
              </span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-foreground/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            className="relative mt-auto flex h-64 items-start justify-center overflow-hidden"
            style={{
              background: `radial-gradient(ellipse at 50% 100%, color-mix(in oklab, ${accent} 35%, transparent), transparent 70%)`,
            }}
          >
            <Cover project={project} />
          </div>

          <div
            className="relative z-20 py-5 pl-7 pr-20"
            style={{ background: "var(--surface)" }}
          >
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectCards({ items }: { items: Project[] }) {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <Dialog.Root open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.07} className="h-full">
            <ProjectCard project={p} onOpen={() => setOpen(p)} />
          </Reveal>
        ))}
      </div>

      {open && (
        <ProjectModal project={open} links={<ProjectLinks project={open} />} />
      )}
    </Dialog.Root>
  );
}
