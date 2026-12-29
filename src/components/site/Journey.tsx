import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { certifications, education, experience } from "@/data/waleed";
import { Reveal, SplitText } from "./motion-kit";

type Entry = {
  period: string;
  title: string;
  place: string;
  tone: string;
  kind: "education" | "experience" | "achievement";
  points: string[];
};

const TONES = ["magenta", "electric", "gold", "cyan", "jade", "electric"];

const TIMELINE: Entry[] = [
  ...experience.map((e) => ({
    period: e.period,
    title: e.title,
    place: e.org,
    kind: "experience" as const,
    points: e.description,
  })),
  ...education.map((e) => ({
    period: e.period,
    title: e.title,
    place: e.org,
    kind: "education" as const,
    points: [e.grade],
  })),
].map((e, i) => ({ ...e, tone: TONES[i % TONES.length]! }));

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="mono-label">Journey</p>
          </Reveal>
          <SplitText
            as="h2"
            text="Education, experience and the wins along the way."
            className="display mt-5 text-[clamp(2rem,5vw,4rem)]"
          />
        </div>

        <div ref={ref} className="relative mt-16 pl-8 sm:pl-12">
          <div className="absolute left-[3px] top-0 h-full w-px sm:left-[11px]" style={{ background: "var(--hairline)" }} />
          <motion.div
            className="absolute left-[3px] top-0 h-full w-px origin-top sm:left-[11px]"
            style={{
              scaleY,
              background: "linear-gradient(to bottom, var(--tone-cyan), var(--tone-electric), var(--tone-magenta))",
            }}
          />

          <div className="space-y-12">
            {TIMELINE.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05}>
                <div className="relative">
                  <span
                    className="absolute -left-8 top-2 h-2 w-2 rounded-full sm:-left-12 sm:h-2.5 sm:w-2.5"
                    style={{ background: `var(--tone-${e.tone})`, boxShadow: `0 0 16px var(--tone-${e.tone})` }}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="mono-label" style={{ color: `var(--tone-${e.tone})` }}>
                      {e.period}
                    </span>
                    <span className="mono-label">{e.kind}</span>
                  </div>
                  <h3 className="display mt-3 text-2xl sm:text-3xl">{e.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{e.place}</p>
                  <ul className="mt-4 space-y-2">
                    {e.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/80">
                        <span className="mt-[0.42rem] h-1 w-1 shrink-0 rounded-full" style={{ background: `var(--tone-${e.tone})` }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <Reveal>
            <p className="mono-label">Certificates</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <Reveal key={c.title}>
                <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }} data-cursor className="glass h-full rounded-2xl p-6">
                  <h3 className="text-sm font-semibold">{c.title}</h3>
                  <p className="mt-1.5 text-xs text-muted-foreground">{c.org}, {c.date}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
