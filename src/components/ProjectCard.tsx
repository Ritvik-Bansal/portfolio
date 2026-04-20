import { useState } from "react";
import type { Project } from "../data/site";

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  const [imgOk, setImgOk] = useState(!!project.image);

  return (
    <article className="glass glass-interactive group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/30">
        {project.image && imgOk ? (
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/5 to-transparent">
            <span className="font-display text-4xl font-semibold text-white/15">
              {project.title.slice(0, 2)}
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/15 bg-black/35 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-paper/95 backdrop-blur-md"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 border-t border-white/10 p-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">{project.years}</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-paper md:text-2xl">{project.title}</h3>
          <p className="mt-1 font-mono text-[11px] text-tide">{project.role}</p>
        </div>
        <p className="text-sm leading-relaxed text-paper/70 md:text-[15px]">{project.blurb}</p>
        {project.stats && project.stats.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {project.stats.map((s) => (
              <li
                key={s}
                className="glass-subtle rounded-md px-2 py-1 font-mono text-[10px] text-paper/85"
              >
                {s}
              </li>
            ))}
          </ul>
        )}
        {project.links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-wider text-paper/90 underline-offset-4 transition-colors hover:text-ember hover:underline"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
