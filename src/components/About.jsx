import ScrollReveal from "./reactbits/ScrollReveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mono-photo mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-[28px] bg-raised lg:mx-0">
            <img
              src="/projects/about-pic.jpeg"
              alt="Portrait of Donvictory Adewumi"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div>
          <h2 className="section-title mb-8 text-fg">A little about me</h2>

          <ScrollReveal
            as="p"
            baseOpacity={0.12}
            enableBlur
            blurStrength={6}
            baseRotation={0}
            containerClassName="!my-0"
            textClassName="!text-[clamp(1.25rem,2vw,1.625rem)] !leading-[1.4] !font-medium text-fg"
          >
            I got into programming through a passion for decentralized technology and digital
            infrastructure. The deeper I went into software, the more I realized that the best
            products are the ones that truly understand the people using them.
          </ScrollReveal>

          <div className="mt-12 grid gap-6 text-lg leading-relaxed text-muted md:grid-cols-2 md:gap-10">
            <p>
              Before building software full-time, I worked as a customer experience agent. Being on
              the other side of the product, hearing what frustrated users and what made them stay,
              shaped how I build today. I approach every product from a user-first perspective.
            </p>
            <p>
              I design thoughtful, intuitive interfaces that never leave users wondering what to do
              next, and I make sure everything behind them is fully optimized for performance. To me,
              a great product feels effortless to use and is fast and reliable under the hood.
            </p>
          </div>

          <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
            <div>
              <h3 className="heading mb-3 text-xl text-fg">Beyond the code</h3>
              <p className="text-lg leading-relaxed text-muted">
                When I'm not writing code or building products, you'll find me playing the bass
                guitar, playing sports, or at the gym.
              </p>
            </div>
            <figure>
              <h3 className="heading mb-3 text-xl text-fg">Guiding ethos</h3>
              <blockquote className="border-l-2 border-fg pl-5 text-lg leading-relaxed text-fg">
                Every visual element should have an architectural rationale. When code is clean and
                interfaces are clear, user trust follows naturally.
              </blockquote>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
