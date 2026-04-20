import { profile, navItems } from "../data/site";

export function Header() {
  return (
    <header className="glass-strong glass-specular-bar fixed inset-x-0 top-0 z-40">
      <div className="relative z-[1] mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="#" className="group flex shrink-0 items-baseline gap-2">
          <span className="font-display text-lg font-semibold tracking-tight text-paper transition-colors group-hover:text-ember">
            Ritvik Bansal
          </span>
          <span className="hidden font-mono text-[11px] text-paper/50 sm:inline">· portfolio</span>
        </a>
        <nav
          className="flex max-h-10 min-w-0 flex-1 justify-end gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] md:max-h-none md:flex-none md:justify-center [&::-webkit-scrollbar]:hidden"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 rounded-full px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-paper/65 transition-colors hover:bg-white/10 hover:text-paper sm:text-[11px] sm:px-3"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${profile.email}`}
          className="glass-subtle shrink-0 rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-paper transition-colors hover:border-white/25 hover:bg-white/10 sm:px-4 sm:text-[11px]"
        >
          Email
        </a>
      </div>
    </header>
  );
}
