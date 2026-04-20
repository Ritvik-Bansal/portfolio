import { profile } from "../data/site";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-28 border-t border-white/10 px-5 py-12 md:py-14">
      <div className="glass mx-auto max-w-6xl rounded-[28px] p-8 md:flex md:items-end md:justify-between md:gap-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">Contact</p>
          <p className="mt-2 font-display text-2xl text-paper">{profile.name}</p>
          <p className="mt-1 text-sm text-paper/60">{profile.location}</p>
          <div className="mt-4 flex flex-col gap-2 font-mono text-[12px] text-paper/65">
            <a className="w-fit text-paper transition-colors hover:text-ember" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="w-fit transition-colors hover:text-ember" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="w-fit transition-colors hover:text-ember" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <span>{profile.phone}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
