import { motion } from "framer-motion";
import { aboutParagraphs } from "@/data/waleed";
import { Counter, Reveal, SplitText } from "./motion-kit";

const STATS = [
  { value: 10, suffix: "+", label: "Featured Projects" },
  { value: 25, suffix: "+", label: "Technologies and tools" },
  { title: "Full Stack", label: "Primary specialty" },
  { title: "Lahore", label: "Location" },
];

const PILLARS = [
  {
    tone: "cyan",
    title: "Mobile",
    body: "Cross-platform apps with React Native, Expo and TypeScript.",
  },
  {
    tone: "electric",
    title: "Backend",
    body: "REST APIs with Node.js and FastAPI, with PostgreSQL, SQLite and Firebase.",
  },
  {
    tone: "magenta",
    title: "AI",
    body: "AI features inside real apps, from disease detection to the Gemini API.",
  },
  {
    tone: "gold",
    title: "Web",
    body: "Responsive, pixel-perfect interfaces with React, Next.js and Tailwind CSS.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--hairline), transparent)",
        }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Reveal>
              <p className="mono-label">About</p>
            </Reveal>
            <SplitText
              as="h2"
              text="Developer. Problem solver. Computer Science graduate."
              className="display mt-5 text-[clamp(2rem,4.6vw,3.5rem)]"
            />
          </div>

          <div className="space-y-8">
            {aboutParagraphs
              .filter((_, i) => i !== 1)
              .map((p, i) => (
                <Reveal key={p} delay={0.05 + i * 0.07}>
                  <p
                    className={
                      i === 0
                        ? "text-lg leading-relaxed text-foreground/90 sm:text-xl"
                        : "leading-relaxed text-muted-foreground"
                    }
                  >
                    {p}
                  </p>
                </Reveal>
              ))}

            <div className="grid gap-3 sm:grid-cols-2">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={0.06 * i}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="glass h-full rounded-2xl p-5"
                    data-cursor
                  >
                    <div className="mb-3 flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background: `var(--tone-${p.tone})`,
                          boxShadow: `0 0 12px var(--tone-${p.tone})`,
                        }}
                      />
                      <h3 className="text-sm font-semibold tracking-wide">
                        {p.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl lg:grid-cols-4"
          style={{ background: "var(--hairline)" }}
        >
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="h-full bg-background p-7 sm:p-9">
                <div className="display text-[clamp(2rem,4vw,3.2rem)]">
                  {s.value !== undefined ? (
                    <Counter
                      to={s.value}
                      suffix={s.suffix}
                      className="text-gradient"
                    />
                  ) : (
                    <span className="text-gradient">{s.title}</span>
                  )}
                </div>
                <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
