import { lazy, Suspense, useEffect, useRef, useState } from "react";

// matter-js is heavy, so the physics only loads when the visitor gets close.
const FallingText = lazy(() => import("./reactbits/FallingText"));

// One word per tile: the physics splits on every space.
const WORDS = [
  "Frontend", "Backend", "Automation", "Systems", "User-first",
  "React", "Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL",
  "Supabase", "Prisma", "APIs", "Tailwind", "GSAP", "Accessibility",
  "Performance", "Lagos",
];

export default function WordPile() {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative mt-20 h-[24rem] rounded-[28px] bg-raised sm:h-[28rem]" aria-hidden="true">
      {near && (
        <Suspense fallback={null}>
          <FallingText
            text={WORDS.join(" ")}
            highlightWords={["User-first", "Automation"]}
            trigger="scroll"
            variant="tiles"
            split="words"
            gravity={0.9}
            bounciness={0.35}
            scatter={0.6}
            fontSize="clamp(1rem, 2.2vw, 1.75rem)"
            accentColor="#0a0a0a"
            theme="light"
            className="cursor-target font-display font-semibold"
          />
        </Suspense>
      )}
      <p className="pointer-events-none absolute left-0 right-0 top-4 motion-reduce:hidden text-center text-sm text-subtle">
        Drag the words around
      </p>
    </div>
  );
}
