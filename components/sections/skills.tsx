const skills = [
  {
    title: "Front End Developer",
    description:
      "Building responsive, accessible web interfaces with clean structure and modern layouts—focused on turning designs into fast, maintainable code.",
  },
  {
    title: "UI UX Design",
    description:
      "Designing wireframes, interactive prototypes, and structured layouts in Figma, bridging visual clarity with practical usability across web and mobile.",
  },
  {
    title: "Mobile Dev",
    description:
      "Developing cross-platform mobile apps with Flutter and Dart, using local storage and lightweight serverless setups to ship functional student and personal projects.",
  },
  {
    title: "AI Integration",
    description:
      "Connecting practical AI APIs such as Gemini API into real applications, paired with structured PRD and technical documentation from concept to implementation.",
  },
];

export default function Skills() {
  return (
    <section id="keahlian" className="bg-surface">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 md:px-12 md:py-28">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary-container">
          02 / Skills
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-on-surface md:text-[40px] md:leading-[46px]">
          Keahlian
        </h2>

        <ul className="mt-8 divide-y divide-outline-variant border-y border-outline-variant md:mt-12">
          {skills.map((skill) => (
            <li
              key={skill.title}
              className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:items-center md:gap-6 md:py-8"
            >
              <h3 className="font-serif text-xl font-semibold tracking-tight text-on-surface md:col-span-4 md:text-2xl">
                {skill.title}
              </h3>
              <p className="text-sm leading-6 text-on-surface-variant md:col-span-8 md:max-w-2xl md:text-[15px]">
                {skill.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
