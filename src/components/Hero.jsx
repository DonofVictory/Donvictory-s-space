import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SplitText from "./reactbits/SplitText";
import { scrollToTarget } from "../lib/smoothScroll";
import { makeBadgeImages } from "../lib/badgeImage";

// three.js is large, so the badge loads after the text is on screen.
const Lanyard = lazy(() => import("./reactbits/Lanyard"));

function Badge() {
  const [faces, setFaces] = useState(null);

  useEffect(() => {
    let alive = true;
    makeBadgeImages("/projects/about-pic.jpeg").then((f) => alive && setFaces(f));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      {faces && (
        <Suspense fallback={null}>
          <Lanyard
            frontImage={faces.front}
            backImage={faces.back}
            cardColor="#ffffff"
            finish="matte"
            strapColor="#0a0a0a"
            metal="silver"
            size={0.52}
            strapLength={0.55}
            breeze={0.12}
            damping={0.78}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="intro" className="relative overflow-hidden lg:flex lg:min-h-[100svh] lg:items-center">
      {/* Phones: badge on top. Desktop: badge owns the right half, edge to edge. */}
      <div className="relative h-[48svh] min-h-[22rem] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
        <Badge />
        <p className="pointer-events-none absolute bottom-2 left-0 right-0 text-center text-xs text-subtle motion-reduce:hidden lg:bottom-16">
          Drag the badge
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 lg:pointer-events-none lg:px-12 lg:pb-0">
        <div className="pt-4 lg:pointer-events-auto lg:max-w-[46%] lg:pt-24">
          <p className="mb-3 text-lg text-muted">Hello, I'm</p>

          <h1 className="display text-[clamp(2.5rem,5.2vw,4rem)] text-fg">
            <SplitText
              text="Donvictory Adewumi"
              tag="span"
              textAlign="left"
              className="py-[0.06em]"
              splitType="chars"
              delay={30}
              duration={0.9}
              trigger="load"
            />
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">
            A software developer building user-first products that are fast, secure, and precise in
            both logic and design. I work with JavaScript, React, and Next.js on the frontend, and
            build automated workflows that power reliable backend systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#works");
              }}
              className="btn btn-solid cursor-target"
            >
              View projects <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost cursor-target"
            >
              Read resume / CV <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2.5 text-sm text-muted">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fg opacity-40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fg" />
            </span>
            <span>
              <span className="font-semibold text-fg">Available for work</span> in Lagos, Nigeria,
              and remote worldwide
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
