import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, source } from "@/data/showcase";
import { Contact } from "./Contact";
import { ProjectCards } from "./ProjectCards";
import { Reveal, SplitText } from "./motion-kit";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "mobile", label: "Mobile" },
  { key: "web", label: "Web" },
];

export function Projects({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [filter, setFilter] = useState("all");
  const items = projects.filter((_, i) =>
    featuredOnly
      ? source[i]!.featured
      : filter === "all" || source[i]!.category === filter,
  );

  return (
    <>
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <p className="mono-label">Selected work</p>
          </Reveal>
          <SplitText
            as="h2"
            text={featuredOnly ? "Featured Projects" : "My Project Showcase"}
            className="display mt-5 text-[clamp(2.2rem,5.5vw,4rem)]"
          />
          <p className="mt-4 text-muted-foreground">
            Select a project to see its screenshots and details.
          </p>

          {featuredOnly ? null : (
            <div className="mt-6 flex gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full border px-5 py-2 text-sm ${filter === f.key ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}

          <div className="mt-10">
            <ProjectCards items={items} />
          </div>

          {featuredOnly ? (
            <Link
              to="/portfolio"
              className="mt-8 inline-flex rounded-full border px-6 py-3 text-sm hover:bg-secondary"
            >
              See all projects
            </Link>
          ) : null}
        </div>
      </section>

      {featuredOnly ? null : <Contact />}
    </>
  );
}
