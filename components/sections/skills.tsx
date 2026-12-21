const skills = [
  {
    title: "Front End Developer",
    description:
      "Building responsive, accessible web interfaces with clean structure and modern layouts—​focused on turning designs into fast, maintainable code.",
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
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:py-0 md:px-[90px] md:pb-[64px] md:pt-[95px]">
        <p className="text-base font-light leading-[1.3] text-primary md:text-[20px]">
          02 / Skills
        </p>
        <h2 className="mt-[6px] font-serif text-2xl font-semibold leading-[1.15] text-on-surface md:text-[clamp(32px,2.22vw,44px)]">
          Keahlian
        </h2>

        <ul className="mt-8 md:mt-[13px]">
          {skills.map((skill) => (
            <li
              key={skill.title}
              className="grid grid-cols-1 gap-2 border-b border-black py-6 md:h-[132px] md:grid-cols-[minmax(0,382px)_minmax(0,1fr)] md:items-center md:gap-0 md:py-0"
            >
              <h3 className="font-serif text-xl font-semibold text-black md:text-[32px] md:leading-[1.1]">
                {skill.title}
              </h3>
              <p className="text-base font-normal leading-[1.3] text-on-surface-variant md:max-w-[808px] md:text-[20px] md:leading-[24px]">
                {skill.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
