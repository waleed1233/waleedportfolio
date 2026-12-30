import { motion, MotionConfig, type Variants } from "framer-motion";
import type { PointerEvent } from "react";
import { skillGroups } from "@/data/waleed";
import { EASE, Reveal, SplitText } from "./motion-kit";

const TONES = ["cyan", "electric", "magenta", "gold", "jade", "cyan"];
const MARQUEE = skillGroups.slice(0, 5).flatMap((g) => g.items);

const card: Variants = {
  hidden: { opacity: 0, y: 50, rotateX: 12, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: EASE,
      staggerChildren: 0.05,
      delayChildren: 0.25,
    },
  },
};
const chip: Variants = {
  hidden: { opacity: 0, scale: 0.5, y: 14 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 320, damping: 18 },
  },
};

// stores the mouse position so the glow can follow it
function trackPointer(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

function SkillCard({
  title,
  items,
  tone,
  index,
}: {
  title: string;
  items: string[];
  tone: string;
  index: number;
}) {
  const accent = `var(--tone-${tone})`;
  const span =
    index === 0
      ? "lg:col-span-2"
      : index === 5
        ? "md:col-span-2 lg:col-span-3"
        : "";

  return (
    <motion.div
      variants={card}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={span}
    >
      <motion.div
        onPointerMove={trackPointer}
        whileHover={{ y: -6 }}
        className="group relative h-full overflow-hidden rounded-3xl p-px"
        style={{ background: "var(--hairline)" }}
      >
        {/* glowing border that follows the mouse */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(260px circle at var(--x) var(--y), ${accent}, transparent 70%)`,
          }}
        />
        <div
          className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] p-7"
          style={{ background: "var(--surface)" }}
        >
          {/* soft light inside the card */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(360px circle at var(--x) var(--y), color-mix(in oklab, ${accent} 16%, transparent), transparent 70%)`,
            }}
          />
          <span className="display pointer-events-none absolute -right-2 -top-4 text-[7rem] text-foreground/5 transition-transform duration-500 group-hover:-translate-x-3 group-hover:scale-110">
            {String(items.length).padStart(2, "0")}
          </span>

          <div className="relative flex items-center gap-3">
            <motion.span
              className="h-8 w-1 rounded-full"
              style={{ background: accent, boxShadow: `0 0 18px ${accent}` }}
              animate={{ scaleY: [1, 0.55, 1], opacity: [1, 0.6, 1] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: index * 0.3,
              }}
            />
            <h3 className="text-base font-semibold">{title}</h3>
          </div>

          <ul className="relative mt-6 flex flex-wrap gap-2.5">
            {items.map((s) => (
              <motion.li key={s} variants={chip}>
                <motion.span
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="block rounded-full border px-3.5 py-1.5 text-xs text-foreground/90 transition-shadow hover:shadow-[0_8px_24px_-6px_var(--glow)]"
                  style={{
                    ["--glow" as string]: accent,
                    borderColor: `color-mix(in oklab, ${accent} 35%, transparent)`,
                    background: `color-mix(in oklab, ${accent} 9%, transparent)`,
                  }}
                >
                  {s}
                </motion.span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Marquee({ reverse }: { reverse?: boolean }) {
  return (
    <div
      className="flex w-max animate-marquee gap-10 pr-10"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {[...MARQUEE, ...MARQUEE].map((s, i) => (
        <span
          key={i}
          className={`display whitespace-nowrap text-3xl sm:text-4xl ${reverse ? "text-gradient opacity-50" : "text-foreground/25"}`}
        >
          {s} •
        </span>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    // "user" turns movement off for people who ask their device to reduce motion
    <MotionConfig reducedMotion="user">
      <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="mono-label">Capabilities</p>
          </Reveal>
          <SplitText
            as="h2"
            text="The stack I actually ship with."
            className="display mt-5 pb-2 text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.15]"
          />

          <div className="mt-12 grid gap-5 [perspective:1200px] md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <SkillCard
                key={g.title}
                title={g.title}
                items={g.items}
                tone={TONES[i % TONES.length]!}
                index={i}
              />
            ))}
          </div>
        </div>

        <div className="relative mt-20 space-y-4 border-y py-6">
          <Marquee />
          <Marquee reverse />
        </div>
      </section>
    </MotionConfig>
  );
}
