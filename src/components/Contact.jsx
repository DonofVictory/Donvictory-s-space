import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, MessageCircle, Twitter } from "lucide-react";
import SplitText from "./reactbits/SplitText";
import WordPile from "./WordPile";

const EMAIL = "donvictoryadewumi4@gmail.com";
const PHONE = "+2349091735644";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Donvictory", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/oluwasegun-donvictory-b27a87221", icon: Linkedin },
  { label: "Twitter / X", href: "https://twitter.com/don_of_victory", icon: Twitter },
];

function useCopy() {
  const [copied, setCopied] = useState(null);
  const copy = (key, value) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
    });
  };
  return [copied, copy];
}

export default function Contact() {
  const [copied, copy] = useCopy();

  return (
    <section id="connect" className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-32 lg:px-12">
      <SplitText
        text="Let's build something together"
        tag="h2"
        textAlign="left"
        className="section-title max-w-[18ch] text-fg py-[0.06em]"
        splitType="words"
        delay={90}
        duration={1}
      />
      <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">
        Available for full-time frontend/full-stack engineering positions, contract builds, and
        technical collaborations. Reach out directly via email, WhatsApp, or socials.
      </p>

      <div className="mt-16 border-t border-line pt-10">
        <a
          href={`mailto:${EMAIL}`}
          className="cursor-target heading link-underline inline-block break-all text-[clamp(1.375rem,3vw,2.25rem)] text-fg"
          data-cursor-label="Email"
        >
          {EMAIL}
        </a>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => copy("email", EMAIL)}
            className="btn btn-ghost cursor-target"
            aria-live="polite"
          >
            {copied === "email" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied === "email" ? "Email copied" : "Copy email"}
          </button>
        </div>
      </div>

      <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-sm text-subtle">Phone and WhatsApp</h3>
          <p className="mb-4 text-xl text-fg">+234 909 173 5644</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/2349091735644"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid cursor-target !py-2.5 !text-sm"
            >
              <MessageCircle size={15} aria-hidden="true" /> Chat on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => copy("phone", PHONE)}
              className="btn btn-ghost cursor-target !py-2.5 !text-sm"
              aria-live="polite"
            >
              {copied === "phone" ? "Number copied" : "Copy number"}
            </button>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm text-subtle">Location and timezone</h3>
          <p className="text-xl text-fg">Lagos, Nigeria (WAT, UTC+1)</p>
          <p className="mt-2 text-muted">Working remotely worldwide. I reply within 24 hours.</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm text-subtle">Elsewhere</h3>
          <ul className="space-y-2">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-target group inline-flex items-center gap-3 text-xl text-fg"
                >
                  <Icon size={18} className="text-muted" aria-hidden="true" />
                  <span className="link-underline">{label}</span>
                  <ArrowUpRight
                    size={16}
                    className="text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <WordPile />

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm text-subtle">
        <p>© {new Date().getFullYear()} Donvictory Adewumi. All rights reserved.</p>
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="link-underline text-muted">
          Download CV
        </a>
      </footer>
    </section>
  );
}
