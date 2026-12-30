import { motion } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

function trackPointer(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

// card with neon light circling its border
export function Glow({
  tone,
  children,
}: {
  tone: string;
  children: ReactNode;
}) {
  const accent = `var(--tone-${tone})`;
  return (
    <motion.div
      onPointerMove={trackPointer}
      whileHover={{ y: -8, scale: 1.03 }}
      className="group relative h-full overflow-hidden rounded-3xl p-[2px]"
      style={{ background: "var(--hairline)" }}
    >
      <motion.div
        className="absolute left-1/2 top-1/2 aspect-square w-[220%]"
        style={{
          x: "-50%",
          y: "-50%",
          background: `conic-gradient(transparent 0 70%, ${accent} 85%, transparent 100%)`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
      <div
        className="relative h-full rounded-[calc(1.5rem-2px)] p-6"
        style={{ background: "var(--surface)" }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at var(--x) var(--y), color-mix(in oklab, ${accent} 25%, transparent), transparent 70%)`,
          }}
        />
        <div className="relative">{children}</div>
      </div>
    </motion.div>
  );
}

export function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.025 }}
    >
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          variants={{
            hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
            show: { opacity: 1, y: 0, filter: "blur(0px)" },
          }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.p>
  );
}

const RINGS = [
  { size: 42, seconds: 18, tone: "cyan", items: ["React", "Expo", "Next.js"] },
  {
    size: 66,
    seconds: 28,
    tone: "magenta",
    items: ["Node.js", "FastAPI", "Python", "TypeScript"],
  },
  {
    size: 90,
    seconds: 40,
    tone: "gold",
    items: ["PostgreSQL", "Firebase", "SQLite", "Tailwind", "GitHub"],
  },
];

export function OrbitStack() {
  return (
    <div
      className="relative mx-auto mt-24 aspect-square w-full max-w-2xl"
      aria-hidden="true"
    >
      <div
        className="absolute inset-[28%] rounded-full blur-3xl animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, var(--tone-electric), transparent 70%)",
        }}
      />
      {RINGS.map((ring, r) => {
        const turn = r % 2 ? -360 : 360;
        const spin = {
          duration: ring.seconds,
          repeat: Infinity,
          ease: "linear" as const,
        };
        return (
          <motion.div
            key={ring.size}
            className="absolute rounded-full border border-dashed"
            style={{
              inset: `${(100 - ring.size) / 2}%`,
              borderColor: `color-mix(in oklab, var(--tone-${ring.tone}) 40%, transparent)`,
            }}
            animate={{ rotate: turn }}
            transition={spin}
          >
            {ring.items.map((item, i) => {
              const angle = (i / ring.items.length) * Math.PI * 2 + r;
              return (
                <span
                  key={item}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${50 + 50 * Math.cos(angle)}%`,
                    top: `${50 + 50 * Math.sin(angle)}%`,
                  }}
                >
                  {/* spins the opposite way so the label stays upright */}
                  <motion.span
                    className="glass block whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold sm:px-4 sm:py-2 sm:text-sm"
                    style={{ color: `var(--tone-${ring.tone})` }}
                    animate={{ rotate: -turn }}
                    transition={spin}
                  >
                    {item}
                  </motion.span>
                </span>
              );
            })}
          </motion.div>
        );
      })}
      <div
        className="display absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-4xl sm:h-32 sm:w-32 sm:text-6xl"
        style={{
          background: "var(--surface)",
          boxShadow: "0 0 60px var(--tone-electric)",
        }}
      >
        <span className="text-gradient">WT</span>
      </div>
    </div>
  );
}
