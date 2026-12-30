import { motion, MotionConfig } from "framer-motion";
import { Bot, Globe, Server, Smartphone } from "lucide-react";
import { aboutParagraphs } from "@/data/waleed";
import { Counter, EASE, Reveal } from "./motion-kit";
import { Glow, WordReveal } from "./AboutFx";

const HEADING = [
  { text: "Developer.", gradient: false },
  { text: "Problem solver.", gradient: true },
  { text: "Computer Science graduate.", gradient: false },
];

const PROFILE = [
  ["name", "Waleed Tahir"],
  ["role", "Full Stack Developer"],
  ["city", "Lahore"],
  ["degree", "BS Computer Science"],
  ["status", "Open to opportunities"],
];

const PILLARS = [
  {
    tone: "cyan",
    icon: Smartphone,
    title: "Mobile",
    body: "Cross-platform apps with React Native, Expo and TypeScript.",
  },
  {
    tone: "electric",
    icon: Server,
    title: "Backend",
    body: "REST APIs with Node.js and FastAPI, with PostgreSQL, SQLite and Firebase.",
  },
  {
    tone: "magenta",
    icon: Bot,
    title: "AI",
    body: "AI features inside real apps, from disease detection to the Gemini API.",
  },
  {
    tone: "gold",
    icon: Globe,
    title: "Web",
    body: "Responsive, pixel-perfect interfaces with React, Next.js and Tailwind CSS.",
  },
];

const STATS = [
  { value: 10, suffix: "+", label: "Featured projects" },
  { value: 25, suffix: "+", label: "Technologies and tools" },
  { title: "Full Stack", label: "Primary specialty" },
  { title: "Lahore", label: "Location" },
];

export function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="relative overflow-hidden py-24 sm:py-32">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
        <div
          className="pointer-events-none absolute -left-40 top-20 h-[32rem] w-[32rem] rounded-full opacity-25 blur-[120px] animate-pulse-glow"
          style={{ background: "var(--tone-electric)" }}
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative grid gap-14 lg:grid-cols-2">
            <div>
              <p className="mono-label">About</p>
              <h2 className="display mt-6 text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[1.08]">
                {HEADING.map((line, i) => (
                  <motion.span
                    key={line.text}
                    className={`block pb-1 ${line.gradient ? "text-gradient" : ""}`}
                    initial={{ opacity: 0, x: -60, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.18, ease: EASE }}
                  >
                    {line.text}
                  </motion.span>
                ))}
              </h2>

              {/* profile written as code */}
              <Reveal delay={0.3}>
                <div className="glass animate-float mt-10 max-w-md overflow-hidden rounded-2xl font-mono text-xs sm:text-sm">
                  <div className="flex items-center gap-2 border-b px-4 py-3">
                    {["magenta", "gold", "jade"].map((c) => (
                      <span
                        key={c}
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: `var(--tone-${c})` }}
                      />
                    ))}
                    <span className="ml-3 text-muted-foreground">
                      profile.json
                    </span>
                  </div>
                  <div className="space-y-2 p-5">
                    <p>{"{"}</p>
                    {PROFILE.map(([key, value], i) => (
                      <motion.p
                        key={key}
                        className="pl-4"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + i * 0.2 }}
                      >
                        <span style={{ color: "var(--tone-cyan)" }}>
                          "{key}"
                        </span>
                        :{" "}
                        <span style={{ color: "var(--tone-jade)" }}>
                          "{value}"
                        </span>
                        {i < PROFILE.length - 1 && ","}
                      </motion.p>
                    ))}
                    <p>
                      {"}"}{" "}
                      <span
                        className="animate-pulse"
                        style={{ color: "var(--tone-cyan)" }}
                      >
                        ▍
                      </span>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="space-y-6">
              {aboutParagraphs
                .filter((_, i) => i !== 1)
                .map((p, i) => (
                  <WordReveal
                    key={p}
                    text={p}
                    className={
                      i === 0
                        ? "text-lg leading-relaxed text-foreground/90 sm:text-xl"
                        : "leading-relaxed text-muted-foreground"
                    }
                  />
                ))}
              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                {PILLARS.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.1}>
                    <Glow tone={p.tone}>
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-500 group-hover:rotate-[360deg]"
                        style={{
                          color: `var(--tone-${p.tone})`,
                          background: `color-mix(in oklab, var(--tone-${p.tone}) 15%, transparent)`,
                        }}
                      >
                        <p.icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-semibold">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {p.body}
                      </p>
                    </Glow>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <Glow tone={PILLARS[i]!.tone}>
                  <div className="display text-[clamp(2.4rem,4vw,3.6rem)]">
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
                  <p className="mt-2 text-sm text-muted-foreground">
                    {s.label}
                  </p>
                </Glow>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
