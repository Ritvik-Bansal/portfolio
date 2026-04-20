import { highlights, leadershipRoles } from "../data/site";

export function Recognition() {
  return (
    <section id="recognition" className="scroll-mt-28 px-5 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ember">Recognition</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-paper md:text-4xl">Awards & leadership</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {highlights.map((h) => (
            <div key={h.title} className="glass glass-interactive rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-paper">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/70">{h.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">Leadership & roles</p>
          <p className="mt-2 max-w-3xl text-sm text-paper/65">
            Highlights from student organizations, nonprofit leadership, and school service.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {leadershipRoles.map((role) => (
              <div key={role.title} className="glass glass-interactive rounded-2xl p-5">
                <h3 className="font-display text-base font-semibold text-paper">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{role.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
