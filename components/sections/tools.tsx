import TechIcon, { type TechName } from "@/components/tech-icon";

const stacks: {
  title: string;
  items: { name: string; icon: TechName }[];
}[] = [
  {
    title: "Front-End Web",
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
    <section id="tools" className="bg-surface-low">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-[90px] md:py-[40px]">
        <p className="text-base font-semibold uppercase tracking-[0.02em] text-primary md:text-[20px]">
          02 / Tools
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[38px]">
          Stack teknologi
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-5">
          {stacks.map((stack) => (
            <div
              key={stack.title}
              className="min-h-[174px] rounded-[8px] border border-outline-variant bg-surface px-[18px] py-[12px]"
            >
              <h3 className="font-serif text-lg font-semibold leading-[1.15] text-on-surface md:text-[22px]">
                {stack.title}
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {stack.items.map((item) => (
                  <li key={item.name} className="flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-[7px] bg-surface-low">
                      <TechIcon name={item.icon} />
                    </span>
                    <span className="text-sm font-semibold text-on-surface md:text-[16px]">
                      {item.name}
                    </span>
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
