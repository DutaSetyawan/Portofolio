import TechIcon, { type TechName } from "@/components/tech-icon";

const stacks: {
  title: string;
  items: { name: string; icon: TechName }[];
}[] = [
  {
    title: "Front End Web",
    items: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Mobile Development",
    items: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
    ],
  },
  {
    title: "Design & Prototyping",
    items: [{ name: "Figma", icon: "figma" }],
  },
  {
    title: "AI & Backend",
    items: [
      { name: "Gemini API", icon: "gemini" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Local device storage", icon: "storage" },
      { name: "Arsitektur serverless", icon: "serverless" },
    ],
  },
];

export default function Tools() {
  return (
    <section id="tools" className="bg-surface-container">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary-container">
          02 / Tools
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-on-surface md:text-[40px] md:leading-[46px]">
          Stack teknologi
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-10">
          {stacks.map((stack) => (
            <div
              key={stack.title}
              className="rounded-[3px] border border-outline-variant bg-surface p-5"
            >
              <h3 className="text-[13px] font-semibold tracking-[0.02em] text-on-surface">
                {stack.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {stack.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2.5 text-xs text-on-surface-variant"
                  >
                    <TechIcon name={item.icon} />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
