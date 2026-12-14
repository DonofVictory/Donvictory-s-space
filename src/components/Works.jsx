import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ScrollExpand from "./reactbits/ScrollExpand";
import ScrollStack, { ScrollStackItem } from "./reactbits/ScrollStack";

const firstSentence = (text) => {
  const match = text.match(/^.+?[.!?](\s|$)/);
  return (match ? match[0] : text).trim();
};

const isNarrow = () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

function ProjectCard({ project, index, total, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="cursor-target group grid h-full w-full gap-6 text-left md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-10"
      data-cursor-label="Open"
      aria-label={`Open details for ${project.title}`}
    >
      <div className="aspect-[16/10] overflow-hidden rounded-[18px] bg-raised md:aspect-auto md:h-full">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-col justify-between gap-6 md:py-2">
        <p className="text-sm tabular-nums text-subtle">
          {index + 1} of {total}
        </p>
        <div className="space-y-3">
          <h3 className="heading text-2xl text-fg sm:text-[1.75rem]">{project.title}</h3>
          <p className="max-w-[44ch] leading-relaxed text-muted">
            {firstSentence(project.impact || project.desc)}
          </p>
          <p className="text-sm text-subtle">{project.tags.join(", ")}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg">
          <span className="link-underline">Read more</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

export default function Works({ projects, onSelectProject }) {
  const [narrow] = useState(isNarrow);
  const featured = projects[0];

  return (
    <section id="works" aria-labelledby="works-title">
      <h2 id="works-title" className="sr-only">
        Selected projects
      </h2>

      {/* Scroll Expand: a black band where the first project grows to fill the screen. */}
      <div aria-hidden="true" className="bg-fg [&_img]:brightness-[0.5]">
        <ScrollExpand
          useWindowScroll
          src="/projects/PropertyJar.png"
          alt=""
          startWidth={narrow ? 84 : 44}
          startHeight={narrow ? 42 : 58}
          startRadius={24}
          mediaZoom={1.25}
          scrollDistance={1.1}
          holdDistance={0.3}
          overlayScrim={0.6}
          title={<span className="display text-[clamp(2.25rem,5vw,4rem)] text-white">Selected projects</span>}
        >
          <div className="max-w-2xl">
            <p className="heading text-[clamp(1.75rem,3.4vw,2.75rem)] text-white">{featured.title}</p>
            <p className="mx-auto mt-4 max-w-[44ch] text-lg text-white/85">
              {firstSentence(featured.impact || featured.desc)}
            </p>
          </div>
        </ScrollExpand>
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-28 lg:px-12">
        <p className="max-w-[40ch] text-xl leading-relaxed text-muted">
          Products I've designed and built, from real estate to tax guidance. Open one to read more.
        </p>
      </div>

      <div className="mx-auto max-w-7xl pb-16 pt-10">
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          itemDistance={narrow ? 60 : 90}
          itemStackDistance={18}
          stackPosition={narrow ? "12%" : "14%"}
          baseScale={0.88}
          itemScale={0.02}
          dimAmount={0.08}
          holdDistance={120}
        >
          {projects.map((project, i) => (
            <ScrollStackItem
              key={project.id}
              itemClassName="!h-auto !p-4 sm:!p-5 md:!h-[26rem] !rounded-[24px] border border-line"
            >
              <ProjectCard project={project} index={i} total={projects.length} onOpen={onSelectProject} />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
