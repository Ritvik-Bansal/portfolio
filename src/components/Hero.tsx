import { profile } from "../data/site";

const HERO_PHOTO = `${import.meta.env.BASE_URL}images/projects/self.JPG`;

function HeroPhoto({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="glass overflow-hidden rounded-2xl p-0 shadow-none">
        <img
          src={HERO_PHOTO}
          alt="Ritvik Bansal presenting the Pedestrian Archetypes poster at IEEE IV in Cluj, Romania"
          className="aspect-[3/4] w-full object-cover object-[70%_50%] transition-transform duration-500 ease-out hover:scale-[1.02] sm:aspect-[4/5]"
          width={760}
          height={950}
          decoding="async"
        />
      </div>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <div className="glass glass-specular-panel relative flex min-w-0 flex-1 flex-col rounded-[28px] p-6 md:p-8">
            <div className="relative z-[1] flex min-w-0 flex-1 flex-col">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ember">Builder · Research · Mobile</p>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-paper md:text-6xl">
                {profile.name}
                <span className="block text-2xl font-medium text-paper/65 md:text-3xl">
                  {profile.degree}
                </span>
              </h1>

              <HeroPhoto className="mt-8 w-full max-w-xs sm:max-w-sm lg:hidden" />

              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-paper/70 md:text-xl lg:mt-0">
                {profile.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {profile.focus.map((f) => (
                  <span
                    key={f}
                    className="glass-subtle rounded-full px-3 py-1.5 font-mono text-[11px] text-paper/90"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="glass-interactive group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/90 px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-wider text-ink shadow-lg hover:bg-white"
                >
                  Explore work
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[12px] uppercase tracking-wider text-paper/60 underline-offset-4 transition-colors hover:text-paper hover:underline"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-[12px] uppercase tracking-wider text-paper/60 underline-offset-4 transition-colors hover:text-paper hover:underline"
                >
                  Email
                </a>
                <a
                  href="https://pathpal.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[12px] uppercase tracking-wider text-tide underline-offset-4 transition-colors hover:text-paper/90 hover:underline"
                >
                  pathpal.org
                </a>
              </div>
              <p className="mt-10 max-w-xl font-mono text-[11px] leading-relaxed text-paper/55 md:mt-12">
                {profile.location} · {profile.highSchool} ({profile.hsDetail}) ·{" "}
                <a className="text-tide transition-colors hover:text-paper" href={profile.schoolUrl}>
                  {profile.school}
                </a>
              </p>
            </div>
          </div>

          <HeroPhoto className="hidden w-full max-w-[min(100%,380px)] shrink-0 lg:sticky lg:top-28 lg:block xl:max-w-[400px]" />
        </div>
      </div>
    </section>
  );
}
