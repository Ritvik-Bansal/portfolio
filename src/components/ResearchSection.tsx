import { profile } from "../data/site";

const avBullets = [
  "UCSC SIP: funded work on pedestrian behavior for autonomous vehicle safety; PedAnalyze annotation tooling on GitHub; co-authored IEEE IV 2025 work on pedestrian archetypes.",
  "Presented at IEEE IV 2025 (Cluj, Romania); first-author contribution pipeline toward ECCV 2026 with novel archetype categories.",
];

const oralBullets = [
  "PerioVision: radiograph-free periodontitis screening from dental imaging with lightweight CV for mobile deployment; first place at iStartValley AI competition.",
  "Oralytics: near-UV hardware, iOS surface, and YOLOv11-family detectors for plaque, calculus, and gingivitis; manuscript submitted for publication.",
  "MIT BWSI Medlytics: speech-based oral cancer screening with CNNs on large curated audio sets; clinical metrics and demo at scale.",
];

export function ResearchSection() {
  return (
    <section id="research" className="scroll-mt-28 border-y border-white/10 px-5 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-tide">Research lane</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-paper md:text-4xl">Research</h2>
        <p className="mt-3 max-w-2xl text-pretty text-paper/65">
          Two parallel threads: perception and datasets for autonomous systems, and oral health screening with clinical ML.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <div className="glass flex h-full flex-col rounded-[28px] p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">Autonomous systems & perception</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-paper md:text-2xl">
              Pedestrian behavior, PedAnalyze, and publication work
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/70">
              Structured datasets and annotation tooling for pedestrian archetypes and AV safety testing, with collaborators at UC Santa
              Cruz and related publication venues.
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-paper/70">
              {avBullets.map((text) => (
                <li key={text} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">Links</p>
              <div className="mt-3 space-y-2 font-mono text-[12px]">
                <a
                  className="glass-subtle glass-interactive block rounded-xl px-3 py-2.5 text-paper transition-colors hover:text-ember"
                  href="https://ieeexplore.ieee.org/document/11097414"
                  target="_blank"
                  rel="noreferrer"
                >
                  IEEE Xplore - pedestrian archetypes ↗
                </a>
                <a
                  className="glass-subtle glass-interactive block rounded-xl px-3 py-2.5 text-paper transition-colors hover:text-ember"
                  href="https://github.com/PedSim/pedanalyze-web"
                  target="_blank"
                  rel="noreferrer"
                >
                  PedAnalyze annotator (GitHub) ↗
                </a>
                <a
                  className="glass-subtle glass-interactive block rounded-xl px-3 py-2.5 text-paper transition-colors hover:text-ember"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn - research updates ↗
                </a>
              </div>
            </div>
          </div>

          <div className="glass flex h-full flex-col rounded-[28px] p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-tide">Oral health & clinical ML</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-paper md:text-2xl">
              Imaging, audio, and deployable screening
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/70">
              Hardware-aware pipelines and mobile surfaces for oral disease screening and speech-based screening, with emphasis on
              measurable clinical metrics and real-world data collection.
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-paper/70">
              {oralBullets.map((text) => (
                <li key={text} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tide" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">Links</p>
              <div className="mt-3 space-y-2 font-mono text-[12px]">
                <a
                  className="glass-subtle glass-interactive block rounded-xl px-3 py-2.5 text-paper transition-colors hover:text-ember"
                  href="https://docs.google.com/presentation/d/1-vy-vdHlHaLcVrKUyJxOwT5igJ8JMgQx/edit?usp=sharing&ouid=106208746671063678406&rtpof=true&sd=true"
                  target="_blank"
                  rel="noreferrer"
                >
                  PerioVision (slides) ↗
                </a>
                <a
                  className="glass-subtle glass-interactive block rounded-xl px-3 py-2.5 text-paper transition-colors hover:text-ember"
                  href="https://oralytix.info/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Oralytix ↗
                </a>
                <a
                  className="glass-subtle glass-interactive block rounded-xl px-3 py-2.5 text-paper transition-colors hover:text-ember"
                  href="https://github.com/Ritvik-Bansal/oralytics"
                  target="_blank"
                  rel="noreferrer"
                >
                  Oralytics (GitHub) ↗
                </a>
                <a
                  className="glass-subtle glass-interactive block rounded-xl px-3 py-2.5 text-paper transition-colors hover:text-ember"
                  href="https://github.com/Ritvik-Bansal/BWSI-Final-Project-Oral-Cancer-App"
                  target="_blank"
                  rel="noreferrer"
                >
                  MIT BWSI Medlytics - oral cancer app (GitHub) ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
