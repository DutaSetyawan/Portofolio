import TechIcon, { type TechName } from "@/components/tech-icon";

const stacks: {
  title: string;
  compact?: boolean;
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
    compact: true,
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
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-[90px] md:pb-[38px] md:pt-[36px]">
        <p className="text-base font-semibold uppercase leading-[1.3] tracking-[0.02em] text-primary md:text-[20px]">
          02 / Tools
        </p>
        <h2 className="mt-[13px] font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[38px]">
          Stack teknologi
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-[31px]">
          {stacks.map((stack) => (
            <div
              key={stack.title}
              className="rounded-[8px] border border-[#ded4cc] bg-surface px-[18px] py-[12px] md:h-[170px]"
            >
              <h3 className="font-serif text-lg font-semibold leading-[1.15] text-on-surface md:text-[22px]">
                {stack.title}
              </h3>
              <ul
                className={
                  stack.compact
                    ? "mt-[10px] space-y-[3px]"
                    : "mt-[10px] space-y-1.5"
                }
              >
                {stack.items.map((item) => (
                  <li key={item.name} className="flex items-center gap-2.5">
                    <span
                      className={
                        stack.compact
                          ? "flex size-6 shrink-0 items-center justify-center rounded-[5px] bg-surface-low [&>svg]:size-[18px]"
                          : "flex size-8 shrink-0 items-center justify-center rounded-[7px] bg-surface-low"
                      }
                    >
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
