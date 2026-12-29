import { motion } from "framer-motion";
import { skillGroups } from "@/data/waleed";
import { Reveal, SplitText } from "./motion-kit";

const TONES = ["cyan", "electric", "magenta", "gold", "jade", "cyan"];
const MARQUEE = skillGroups.slice(0, 5).flatMap((g) => g.items);

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="mono-label">Capabilities</p>
          </Reveal>
          <SplitText
            as="h2"
            text="The stack I actually ship with."
            className="display mt-5 text-[clamp(2rem,5vw,4rem)]"
          />
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.07}>
              <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }} className="glass h-full rounded-3xl p-7" data-cursor>
                <div className="mb-6 flex items-center gap-3">
                  <span
                    className="h-8 w-1 rounded-full"
                    style={{ background: `var(--tone-${TONES[gi]})`, boxShadow: `0 0 18px var(--tone-${TONES[gi]})` }}
                  />
                  <h3 className="text-base font-semibold">{g.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border px-3 py-1.5 text-xs text-foreground/85"
                      style={{
                        borderColor: `color-mix(in oklab, var(--tone-${TONES[gi]}) 35%, transparent)`,
                        background: `color-mix(in oklab, var(--tone-${TONES[gi]}) 8%, transparent)`,
                      }}
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="relative mt-20 flex overflow-hidden border-y py-5" style={{ borderColor: "var(--hairline)" }}>
        <div className="animate-marquee flex shrink-0 gap-10 pr-10">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={`${m}-${i}`} className="display whitespace-nowrap text-2xl text-muted-foreground/60 sm:text-3xl">
              {m} <span style={{ color: "var(--tone-cyan)" }}>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
