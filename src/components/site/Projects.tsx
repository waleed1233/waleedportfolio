import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, source } from "@/data/showcase";
import { Contact } from "./Contact";
import { ProjectCards } from "./ProjectCards";
import { EASE, Reveal } from "./motion-kit";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "mobile", label: "Mobile" },
  { key: "web", label: "Web" },
];

export function Projects({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [filter, setFilter] = useState("all");
  const count = (key: string) =>
    key === "all"
      ? projects.length
      : source.filter((p) => p.category === key).length;
  const items = featuredOnly
    ? projects.filter((_, i) => source[i]!.featured).slice(0, 2)
    : projects.filter(
        (_, i) => filter === "all" || source[i]!.category === filter,
      );
  const words = featuredOnly
    ? ["Featured", "Projects"]
    : ["My", "Project", "Showcase"];

  return (
    <>
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
        {["cyan", "magenta"].map((tone, i) => (
          <motion.div
            key={tone}
            className="pointer-events-none absolute h-[30rem] w-[30rem] rounded-full opacity-20 blur-[120px]"
            style={{
              background: `var(--tone-${tone})`,
              top: i ? "45%" : "0%",
              left: i ? "70%" : "-5%",
            }}
            animate={{ x: [0, 80, -40, 0], y: [0, -60, 40, 0] }}
            transition={{
              duration: 18 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center">
            <Reveal>
              <p className="mono-label">Selected work</p>
            </Reveal>
            <h2 className="display mt-5 text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.15]">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  className={`mr-[0.25em] inline-block pb-2 last:mr-0 ${i === words.length - 1 ? "text-gradient" : ""}`}
                  initial={{
                    opacity: 0,
                    y: 50,
                    rotateX: -80,
                    filter: "blur(10px)",
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    filter: "blur(0px)",
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.15, ease: EASE }}
                >
                  {word}
                </motion.span>
              ))}
            </h2>
            <p className="mt-3 text-muted-foreground">
              Select a project to see its screenshots and details.
            </p>

            {featuredOnly ? null : (
              <div className="glass mt-8 inline-flex gap-1 rounded-full p-1.5">
                {FILTERS.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    aria-pressed={filter === f.key}
                    onClick={() => setFilter(f.key)}
                    className={`relative rounded-full px-5 py-2 text-sm ${filter === f.key ? "text-primary-foreground" : ""}`}
                  >
                    {filter === f.key && (
                      // the coloured pill slides between buttons
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            "linear-gradient(100deg, var(--tone-cyan), var(--tone-electric))",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative">
                      {f.label}{" "}
                      <span className="text-xs opacity-70">{count(f.key)}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* the key replays the card animation when the filter changes */}
          <div key={filter} className="mt-12">
            <ProjectCards items={items} />
          </div>

          {featuredOnly ? (
            <div className="mt-10 text-center">
              <Link
                to="/portfolio"
                className="inline-flex rounded-full border px-7 py-3 text-sm hover:bg-secondary"
              >
                See all projects →
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      {featuredOnly ? null : <Contact />}
    </>
  );
}
