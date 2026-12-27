export type TechName =
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "flutter"
  | "dart"
  | "figma"
  | "gemini"
  | "mongodb"
  | "storage"
  | "serverless";

export default function TechIcon({ name }: { name: TechName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width={20}
      height={20}
      className="size-5 shrink-0"
      fill="none"
    >
      {name === "react" && (
        <g stroke="#61dafb" strokeWidth="0.9">
          <circle cx="8" cy="8" r="1.5" fill="#61dafb" stroke="none" />
          <ellipse cx="8" cy="8" rx="6.5" ry="2.5" />
          <ellipse cx="8" cy="8" rx="6.5" ry="2.5" transform="rotate(60 8 8)" />
          <ellipse cx="8" cy="8" rx="6.5" ry="2.5" transform="rotate(120 8 8)" />
        </g>
      )}

      {name === "nextjs" && (
        <>
          <circle
            cx="8"
            cy="8"
            r="6.5"
            fill="#0d0b0d"
            stroke="#faf8f5"
            strokeWidth="0.9"
          />
          <path
            d="M5.6 11V5.2l5.6 7.1"
            stroke="#faf8f5"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.4 5.2v3.6"
            stroke="#faf8f5"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </>
      )}

      {name === "typescript" && (
        <>
          <rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="#3178c6" />
          <text
            x="8"
            y="11.4"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="Arial, sans-serif"
          >
            TS
          </text>
        </>
      )}

      {name === "tailwind" && (
        <g stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round">
          <path d="M1.8 5.6c1.2-2.4 2.8-2.4 4 0s2.8 2.4 4 0 2.8-2.4 4.2 0" />
          <path d="M1.8 10.4c1.2-2.4 2.8-2.4 4 0s2.8 2.4 4 0 2.8-2.4 4.2 0" />
        </g>
      )}

      {name === "flutter" && (
        <>
          <path d="M9.6 1.4 3.8 7.2l2.5 2.5 8.3-8.3Z" fill="#54c5f8" />
          <path d="M9.6 8.3 6.9 11l2.7 2.7h5.8Z" fill="#01579b" />
          <path d="M6.3 9.7 4.6 11.4l5 5h2.6Z" fill="#29b6f6" />
        </>
      )}

      {name === "dart" && (
        <>
          <path d="M2 9.4 6 2h8v8l-4 4Z" fill="#0175c2" />
          <path d="M6 2 10.3 6.3 14 2Z" fill="#13b9fd" />
          <path d="M10 14 10.3 6.3 14 10Z" fill="#01579b" />
        </>
      )}

      {name === "figma" && (
        <>
          <circle cx="5.6" cy="3.9" r="2.3" fill="#f24e1e" />
          <circle cx="10.4" cy="3.9" r="2.3" fill="#ff7262" />
          <circle cx="5.6" cy="8" r="2.3" fill="#a259ff" />
          <circle cx="10.4" cy="8" r="2.3" fill="#1abcfe" />
          <circle cx="5.6" cy="12.1" r="2.3" fill="#0acf83" />
        </>
      )}

      {name === "gemini" && (
        <path
          d="M8 1.2C8.6 5 10.9 7.4 14.8 8 10.9 8.6 8.6 11 8 14.8 7.4 11 5.1 8.6 1.2 8 5.1 7.4 7.4 5 8 1.2Z"
          fill="#4f7df9"
        />
      )}

      {name === "mongodb" && (
        <>
          <path
            d="M8 1.4C5 4.8 4.6 7.8 8 12.2c3.4-4.4 3-7.4 0-10.8Z"
            fill="#47a248"
          />
          <path d="M8 11.8v2.8" stroke="#47a248" strokeWidth="0.9" />
        </>
      )}

      {name === "storage" && (
        <g stroke="#e9924a" strokeWidth="1.1">
          <ellipse cx="8" cy="4" rx="5" ry="2.1" />
          <path d="M3 4v4c0 1.2 2.2 2.1 5 2.1s5-.9 5-2.1V4" />
          <path d="M3 8v4c0 1.2 2.2 2.1 5 2.1s5-.9 5-2.1V8" />
        </g>
      )}

      {name === "serverless" && (
        <g stroke="#e9924a" strokeWidth="1.1" strokeLinejoin="round">
          <path d="M3.2 11.2h8.4a2.6 2.6 0 0 0 .4-5.2A4.3 4.3 0 0 0 3.7 6.4a2.4 2.4 0 0 0-.5 4.8Z" />
          <path d="M6 8.6 8 6.6l2 2M8 6.6v4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
