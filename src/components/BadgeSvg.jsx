import { useId } from "react";

const themes = {
  "ai-agent": {
    from: "#22d3ee",
    to: "#6366f1",
    stroke: "#38bdf8",
    label: "AI",
  },
  solution: {
    from: "#c6ff00",
    to: "#10b981",
    stroke: "#c6ff00",
    label: "SOL",
  },
  maps: {
    from: "#34d399",
    to: "#0ea5e9",
    stroke: "#34d399",
    label: "MAP",
  },
  cloud: {
    from: "#60a5fa",
    to: "#2563eb",
    stroke: "#60a5fa",
    label: "GCP",
  },
  android: {
    from: "#3ddc84",
    to: "#059669",
    stroke: "#3ddc84",
    label: "AND",
  },
  gdg: {
    from: "#fbbc04",
    to: "#ea4335",
    stroke: "#fbbc04",
    label: "GDG",
  },
  event: {
    from: "#f472b6",
    to: "#8b5cf6",
    stroke: "#e879f9",
    label: "DEV",
  },
};

function CenterGlyph({ type, stroke }) {
  switch (type) {
    case "ai-agent":
      return (
        <path
          d="M40 21l4.2 12.8L57 38l-12.8 4.2L40 55l-4.2-12.8L23 38l12.8-4.2L40 21z"
          fill="none"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      );
    case "solution":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M31 28h8a3 3 0 1 1 6 0h4v8a3 3 0 1 0 0 6v8H31V42a3 3 0 1 1 0-6v-8z" />
          <circle cx="40" cy="39" r="2.2" fill={stroke} />
        </g>
      );
    case "maps":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 54s11-10.2 11-19a11 11 0 1 0-22 0c0 8.8 11 19 11 19z" />
          <circle cx="40" cy="35" r="4" />
        </g>
      );
    case "cloud":
      return (
        <path
          d="M30 47h19a7 7 0 0 0 1.4-13.8A9.5 9.5 0 0 0 32 30.8 7.5 7.5 0 0 0 30 47z"
          fill="none"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      );
    case "android":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M29 44a11 11 0 0 1 22 0v3H29v-3z" />
          <path d="M33 31l-3-5M47 31l3-5" />
          <circle cx="35.5" cy="40" r="1.4" fill={stroke} stroke="none" />
          <circle cx="44.5" cy="40" r="1.4" fill={stroke} stroke="none" />
        </g>
      );
    case "gdg":
      return (
        <g fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M34 31l-8 8 8 8" stroke="#4285f4" />
          <path d="M46 31l8 8-8 8" stroke="#34a853" />
          <path d="M42 29l-4 20" stroke="#fbbc04" />
        </g>
      );
    default:
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="40" cy="38" r="9" />
          <path d="M40 25v4M40 47v4M27 38h4M49 38h4" />
        </g>
      );
  }
}

/** Renders an official Builder_BATCHES badge logo image, with hexagonal SVG fallback. */
export default function BadgeSvg({
  src,
  clipCircle = false,
  type = "ai-agent",
  className = "size-16 shrink-0",
}) {
  const uid = useId();
  const t = themes[type] || themes["ai-agent"];

  if (src) {
    return (
      <span
        className={`inline-flex items-center justify-center ${
          clipCircle
            ? "overflow-hidden rounded-full border border-white/15 bg-white"
            : ""
        } ${className}`}
        aria-hidden="true"
      >
        <img
          src={encodeURI(src)}
          alt=""
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-contain ${
            clipCircle
              ? "scale-[1.24]"
              : "drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
          }`}
        />
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={t.from} stopOpacity="0.28" />
          <stop offset="100%" stopColor={t.to} stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={t.from} />
          <stop offset="100%" stopColor={t.to} />
        </linearGradient>
      </defs>

      <polygon
        points="40,5 70,22 70,58 40,75 10,58 10,22"
        fill={`url(#${uid}-grad)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="40,11 64,25 64,55 40,69 16,55 16,25"
        fill="#080808"
        fillOpacity="0.75"
        stroke={t.stroke}
        strokeOpacity="0.3"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <CenterGlyph type={type} stroke={t.stroke} />
    </svg>
  );
}
