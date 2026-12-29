import type { CSSProperties } from "react";

type StarfieldProps = {
  count?: number;
  seed?: number;
  className?: string;
};

function makeStars(count: number, seed: number) {
  let state = seed;
  const random = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };

  return Array.from({ length: count }, (_, index) => {
    const size = 1 + random() * 1.5;
    return {
      id: index,
      left: random() * 100,
      top: random() * 100,
      size,
      bright: size > 2,
      duration: 5.5 + random() * 4,
      delay: -random() * 8,
      minOpacity: 0.16 + random() * 0.14,
      maxOpacity: 0.42 + random() * 0.26,
    };
  });
}

export default function Starfield({
  count = 40,
  seed = 7,
  className = "",
}: StarfieldProps) {
  const stars = makeStars(count, seed);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((star) => (
        <span
          key={star.id}
          className="star absolute rounded-full bg-white"
          style={
            {
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              boxShadow: star.bright
                ? "0 0 4px rgba(255, 255, 255, 0.65)"
                : undefined,
              "--star-min": star.minOpacity,
              "--star-max": star.maxOpacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
