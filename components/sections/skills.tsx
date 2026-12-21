const skills = [
  {
    title: "Front End Developer",
    description:
      "Building responsive, accessible web interfaces with clean structure and modern layouts—focused on turning designs into fast, maintainable code.",
  },
  {
    title: "UI/UX Design",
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
      "Connecting practical AI APIs (such as Gemini API) into real applications, paired with structured PRD and technical documentation from concept to implementation.",
  },
];

export default function Skills() {
  return (
    <section id="keahlian" className="bg-surface">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-[90px] md:py-[70px]">
        <p className="text-base font-light text-primary md:text-[20px]">
          02 / Skills
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[32px]">
          Keahlian
        </h2>

        <ul className="mt-8 md:mt-[57px]">
          {skills.map((skill) => (
            <li
              key={skill.title}
              className="grid grid-cols-1 gap-2 border-b border-black py-6 md:grid-cols-[320px_minmax(0,1fr)] md:items-center md:gap-6 md:py-8"
            >
              <h3 className="font-serif text-xl font-semibold text-black md:text-[32px] md:leading-[1.1]">
                {skill.title}
              </h3>
              <p className="max-w-[835px] text-base font-light leading-[1.45] text-on-surface-variant md:text-[20px]">
                {skill.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
