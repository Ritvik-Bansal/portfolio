import { pressLinks } from "../data/site";

export function PressMedia() {
  return (
    <section id="press" className="relative scroll-mt-28 border-t border-white/10 px-5 py-12 md:py-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[min(70vh,520px)] -translate-y-1/2 bg-[radial-gradient(ellipse_65%_60%_at_50%_50%,rgba(74,155,196,0.22),transparent_65%)]"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl">
        <div className="glass-strong glass-specular-panel relative overflow-hidden rounded-[28px] border border-tide/30 shadow-[0_0_80px_-20px_rgba(74,155,196,0.35)] md:rounded-[32px]">
          <div className="relative z-[1] px-6 py-8 md:px-10 md:py-11 lg:px-12 lg:py-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ember">Press & media</p>
                <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-paper md:text-5xl">
                  In the news
                </h2>
                <p className="mt-4 text-pretty text-base leading-relaxed text-paper/75 md:text-lg">
                  Coverage from local press, the school district, and elected officials—stories that sit alongside the work on this
                  site.
                </p>
              </div>
              <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40 md:text-right">
                {pressLinks.length} features
              </p>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {pressLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="glass glass-interactive group flex min-h-[5.5rem] flex-col justify-between gap-3 rounded-2xl border border-white/12 px-5 py-5 transition-colors hover:border-tide/35 hover:bg-white/[0.06]"
                  >
                    <span className="text-[15px] font-medium leading-snug text-paper md:text-base">{link.label}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-tide transition-colors group-hover:text-paper">
                      Open article <span aria-hidden>↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
