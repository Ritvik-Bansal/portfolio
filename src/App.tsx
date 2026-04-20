import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectGrid } from "./components/ProjectGrid";
import { ResearchSection } from "./components/ResearchSection";
import { Recognition } from "./components/Recognition";
import { PressMedia } from "./components/PressMedia";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <div className="liquid-backdrop" aria-hidden />
      <div className="grain relative min-h-screen">
        <div className="page-shell">
          <Header />
          <main>
            <Hero />
            <ProjectGrid />
            <ResearchSection />
            <PressMedia />
            <Recognition />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
