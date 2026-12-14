import { useCallback, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Menu } from "lucide-react";
import "./index.css";
import { projects } from "./data";
import { startSmoothScroll, scrollToTarget } from "./lib/smoothScroll";
import PillNav from "./components/reactbits/PillNav";
import TargetCursor from "./components/reactbits/TargetCursor";
import ScrollVelocity from "./components/reactbits/ScrollVelocity";
import Hero from "./components/Hero";
import Works from "./components/Works";
import Disciplines from "./components/Disciplines";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectModal from "./components/ProjectModal";
import MobileMenu from "./components/MobileMenu";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: "Home", href: "#intro" },
  { label: "Projects", href: "#works" },
  { label: "Disciplines", href: "#expertise" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#connect" },
];

const MARQUEE_WORDS = ["Frontend", "Backend", "Automation", "System Design", "User-first"];


export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeHref, setActiveHref] = useState("#intro");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => startSmoothScroll(), []);

  // One trigger per section keeps the nav pill on the section in view.
  useEffect(() => {
    const triggers = NAV_ITEMS.map(({ href }) =>
      ScrollTrigger.create({
        trigger: href,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActiveHref(href),
      })
    );
    const topButton = ScrollTrigger.create({
      start: 700,
      onToggle: (self) => setShowScrollTop(self.isActive),
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      triggers.forEach((t) => t.kill());
      topButton.kill();
      window.removeEventListener("load", refresh);
    };
  }, []);

  const closeProject = useCallback(() => setSelectedProject(null), []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // The sheet locks scrolling while open, so close it first, then scroll.
  const handleMobileNav = useCallback((item, event) => {
    event.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      scrollToTarget(item.href);
      window.history.replaceState(null, "", item.href);
    }, 60);
  }, []);

  const handleNav = useCallback((item, _index, event) => {
    if (!item.href?.startsWith("#")) return;
    event.preventDefault();
    scrollToTarget(item.href);
    window.history.replaceState(null, "", item.href);
  }, []);

  return (
    <>
      <a
        href="#works"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to projects
      </a>

      <TargetCursor cursorColor="#ffffff" cursorColorOnTarget="#ffffff" spinDuration={3} size={34} />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a
            href="#intro"
            onClick={(e) => handleNav({ href: "#intro" }, 0, e)}
            className="name-mark cursor-target pointer-events-auto rounded-full border border-line bg-canvas/80 px-4 py-2.5 text-[15px] text-fg backdrop-blur-md sm:text-base"
          >
            Donvictory Adewumi
          </a>
          <div className="pointer-events-auto hidden min-w-0 flex-1 justify-end md:flex">
            <PillNav
              items={NAV_ITEMS}
              activeHref={activeHref}
              onItemClick={handleNav}
              theme="light"
              surface="glass"
              collapse="never"
              highlightColor="#0a0a0a"
              highlightTextColor="#ffffff"
              ariaLabel="Sections"
            />
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="pointer-events-auto flex h-11 items-center gap-2 rounded-full border border-line bg-canvas/80 px-4 text-sm font-semibold text-fg backdrop-blur-md md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={16} aria-hidden="true" /> Menu
          </button>
        </div>
      </header>

      <main>
        <Hero />

        <div className="border-y border-line py-6 sm:py-8" aria-hidden="true">
          <ScrollVelocity
            texts={[MARQUEE_WORDS.join("  ✦  ") + "  ✦  "]}
            velocity={40}
            className="display px-3 text-[clamp(1.5rem,3vw,2.5rem)] text-fg"
            fadeEdges
            skewWithVelocity={6}
          />
        </div>

        <Works projects={projects} onSelectProject={setSelectedProject} />
        <Disciplines />
        <About />
        <Contact />
      </main>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        items={NAV_ITEMS}
        activeHref={activeHref}
        onNavigate={handleMobileNav}
      />

      <ProjectModal project={selectedProject} onClose={closeProject} />

      <button
        type="button"
        onClick={() => scrollToTarget(0)}
        className={`cursor-target fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas/90 text-fg backdrop-blur transition-all duration-300 hover:border-fg ${
          showScrollTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        aria-label="Back to top"
        tabIndex={showScrollTop ? 0 : -1}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
