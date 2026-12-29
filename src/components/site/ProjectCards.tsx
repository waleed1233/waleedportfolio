import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/showcase";
import { Reveal } from "./motion-kit";

function LinkButton({ href, label }: { href: string; label: string }) {
  const base = "inline-flex rounded-full border px-4 py-2 text-xs font-semibold";
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={`${base} hover:bg-secondary`}>
      {label}
    </a>
  ) : (
    <span aria-disabled="true" className={`${base} cursor-not-allowed text-muted-foreground opacity-60`}>
      {label}: coming soon
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  // A bare profile address is not a repository, so label it honestly.
  const profileOnly = /github\.com\/[^/]+\/?$/.test(project.githubUrl);
  return (
    <div className="flex flex-wrap gap-2">
      <LinkButton href={project.githubUrl} label={profileOnly ? "GitHub profile" : "View code on GitHub"} />
      <LinkButton href={project.demoUrl} label="Live demo" />
    </div>
  );
}

function Cover({ project }: { project: Project }) {
  const shots = project.media;

  // Web project: screenshot inside a laptop
  if (!shots[0]!.portrait) {
    return (
      <div className="w-full px-6">
        <div className="rounded-t-2xl border-[10px] border-b-[14px] border-neutral-800 bg-neutral-800">
          <img src={shots[0]!.src} alt="" loading="lazy" className="w-full rounded-sm" />
        </div>
        <div className="-mx-4 h-3 rounded-b-xl bg-gradient-to-b from-neutral-400 to-neutral-600" />
      </div>
    );
  }

  // Mobile app: three phones, the first screenshot in front
  const phone = "rounded-[1.4rem] border-[5px] border-neutral-800 bg-neutral-800 shadow-2xl";
  return (
    <div className="flex w-full items-end justify-center px-4">
      {[shots[1], shots[0], shots[2]].map((shot, i) =>
        shot ? (
          <img
            key={shot.src}
            src={shot.src}
            alt=""
            loading="lazy"
            className={`${phone} ${i === 1 ? "relative z-[1] w-[38%]" : "w-[30%] opacity-80"} ${i === 0 ? "-mr-4" : ""} ${i === 2 ? "-ml-4" : ""}`}
          />
        ) : null,
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const accent = `var(--tone-${project.tone})`;
  const cut = "polygon(0 0, 100% 0, 100% calc(100% - 90px), calc(100% - 70px) 100%, 0 100%)";

  return (
    <div
      className="group h-full rounded-3xl p-[1.5px] transition-transform duration-300 hover:-translate-y-1"
      style={{ background: accent, clipPath: cut }}
    >
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1.5px)]"
        style={{ background: "var(--surface)", clipPath: cut }}
      >
        {/* makes the whole card clickable */}
        <button
          type="button"
          onClick={onOpen}
          data-cursor="Open"
          aria-label={`Open ${project.title}`}
          className="absolute inset-0 z-10"
        />

        <div className="p-7">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{project.title}</h3>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-2 text-sm" style={{ color: accent }}>{project.kicker}</p>
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        </div>

        <div className="mt-auto flex h-64 items-start justify-center overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
          <Cover project={project} />
        </div>

        {/* right padding keeps the buttons clear of the cut corner */}
        <div className="relative z-20 py-5 pl-7 pr-20" style={{ background: "var(--surface)" }}>
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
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

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm" />
        {open ? (
          <Dialog.Content
            className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border p-6 sm:p-8"
            style={{ background: "var(--surface)" }}
          >
            <Dialog.Close aria-label="Close" className="float-right ml-4 rounded-full border p-2 hover:bg-white/10">
              <X className="h-4 w-4" />
            </Dialog.Close>
            <p className="mono-label" style={{ color: `var(--tone-${open.tone})` }}>{open.kicker}</p>
            <Dialog.Title className="display mt-3 text-3xl sm:text-4xl">{open.title}</Dialog.Title>
            <p className="mt-2 text-xs text-muted-foreground">{open.role}</p>

            <div className="mt-6 flex snap-x gap-4 overflow-x-auto pb-3">
              {open.media.map((m, i) => (
                <img
                  key={m.src}
                  src={m.src}
                  alt={`${open.title} screenshot ${i + 1}`}
                  className={`shrink-0 snap-start self-start rounded-xl border ${m.portrait ? "w-44" : "w-full max-w-lg"}`}
                />
              ))}
            </div>

            <Dialog.Description className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {open.description}
            </Dialog.Description>
            <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
              {open.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span style={{ color: `var(--tone-${open.tone})` }}>•</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {open.tech.map((t) => (
                <span key={t} className="rounded-full border px-3 py-1 text-[11px]">{t}</span>
              ))}
            </div>
            <div className="mt-6">
              <ProjectLinks project={open} />
            </div>
          </Dialog.Content>
        ) : null}
      </Dialog.Portal>
    </Dialog.Root>
  );
}