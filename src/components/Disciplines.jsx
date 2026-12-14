import SplitText from "./reactbits/SplitText";

const DISCIPLINES = [
  {
    title: "System design & architecture",
    desc: "Planning how software systems should be structured, how their different parts work together, and how they can grow without becoming difficult to maintain.",
    label: "Areas of focus",
    stack: ["System Design", "Software Architecture", "Scalability", "Modular Design", "Data Modelling"],
  },
  {
    title: "Frontend development",
    desc: "Building responsive and accessible interfaces with reusable components, smooth interactions, and a focus on performance and user experience.",
    label: "Technologies",
    stack: ["React 19", "Next.js", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "Component Design", "WCAG AA"],
  },
  {
    title: "Backend development",
    desc: "Building APIs, server-side applications, and databases that handle application data, business logic, authentication, and communication between systems.",
    label: "Technologies",
    stack: ["Node.js", "Express.js", "PostgreSQL", "REST APIs", "Database Design", "API Security"],
  },
  {
    title: "Rapid backend engineering",
    desc: "Moving quickly from idea to a working backend: planning the system, setting up databases, building APIs, and debugging and testing, while staying hands-on with how every piece works under the hood.",
    label: "Areas of focus",
    stack: ["Rapid Prototyping", "Workflow Automation", "Backend Setup", "API Development", "Database Configuration", "Debugging & Testing"],
  },
];

export default function Disciplines() {
  return (
    <section id="expertise" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <SplitText
        text="Engineering disciplines"
        tag="h2"
        textAlign="left"
        className="section-title mb-12 text-fg py-[0.06em]"
        splitType="chars"
        delay={25}
        duration={0.9}
      />

      <ul className="border-t border-line">
        {DISCIPLINES.map((item) => (
          <li
            key={item.title}
            className="grid gap-5 border-b border-line py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:py-14"
          >
            <h3 className="heading text-2xl text-fg sm:text-[1.75rem]">{item.title}</h3>
            <div className="space-y-5">
              <p className="max-w-[58ch] text-lg leading-relaxed text-muted">{item.desc}</p>
              <p className="text-sm leading-relaxed text-subtle">
                <span className="text-fg">{item.label}:</span> {item.stack.join(", ")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
