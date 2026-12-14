import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { lockScroll } from "../lib/smoothScroll";

// Bottom sheet for phones: thumb-reachable links, swipe down to close.
export default function MobileMenu({ open, onClose, items, activeHref, onNavigate }) {
  const sheetRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && sheetRef.current) {
        const focusable = sheetRef.current.querySelectorAll("a, button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    lockScroll(true);
    window.addEventListener("keydown", onKey);
    requestAnimationFrame(() => sheetRef.current?.querySelector("a")?.focus());
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] md:hidden">
          <motion.div
            className="absolute inset-0 bg-fg/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={sheetRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-canvas px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_50px_-20px_rgb(0_0_0/0.35)]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 500) onClose();
            }}
            data-lenis-prevent
          >
            <div className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-raised-2" aria-hidden="true" />
            <div className="mb-2 flex items-center justify-between">
              <span className="name-mark text-base text-fg">Donvictory Adewumi</span>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-raised text-fg"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav aria-label="Sections">
              <ul className="divide-y divide-line">
                {items.map((item) => {
                  const active = item.href === activeHref;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => onNavigate(item, e)}
                        aria-current={active ? "location" : undefined}
                        className="flex items-center justify-between py-4 font-display text-[1.375rem] font-semibold text-fg"
                      >
                        {item.label}
                        {active && <span className="h-2 w-2 rounded-full bg-fg" aria-hidden="true" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center">
                Read CV <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/2349091735644"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid justify-center"
              >
                <MessageCircle size={15} aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
