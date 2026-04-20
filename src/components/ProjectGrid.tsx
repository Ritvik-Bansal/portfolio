import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "../data/site";
import { ProjectCard } from "./ProjectCard";

const filters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "product", label: "Products" },
  { id: "research", label: "Research" },
  { id: "platform", label: "Platforms" },
  { id: "community", label: "Community" },
];

export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="work" className="scroll-mt-28 px-5 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="glass flex flex-col gap-6 rounded-[28px] p-6 md:flex-row md:items-end md:justify-between md:p-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ember">Selected work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-paper md:text-4xl">Projects & roles</h2>
            <p className="mt-3 max-w-xl text-pretty text-paper/65">
              Nonprofit products, research tooling, and competition-grade engineering with links out to code, papers, and press.
            </p>
          </div>
          <div className="glass-subtle flex flex-wrap gap-2 rounded-2xl p-1.5" role="tablist" aria-label="Filter projects">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-xl px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    active
                      ? "border border-white/20 bg-white/15 text-paper shadow-inner"
                      : "border border-transparent text-paper/55 hover:bg-white/10 hover:text-paper"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6">
          {filtered.map((p) => (
            <div key={p.id} className={p.featured ? "md:col-span-2" : ""}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
