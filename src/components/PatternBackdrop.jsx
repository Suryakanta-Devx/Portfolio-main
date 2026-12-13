/** Decorative SVG wing veins and body outline rendered behind the Butterfly pattern. */
export function ButterflyBackdrop() {
  return (
    <svg
      viewBox="0 0 1200 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
    >
      <defs>
        <linearGradient id="bf-wing-l" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#c6ff00" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="bf-wing-r" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c6ff00" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Left forewing & hindwing */}
      <path
        d="M590 220 C420 40, 80 70, 55 290 C35 450, 260 510, 585 450"
        fill="url(#bf-wing-l)"
        fillOpacity="0.12"
        stroke="url(#bf-wing-l)"
        strokeWidth="2"
      />
      <path
        d="M585 470 C310 490, 120 560, 175 745 C225 890, 460 830, 588 610"
        fill="url(#bf-wing-l)"
        fillOpacity="0.09"
        stroke="url(#bf-wing-l)"
        strokeWidth="2"
      />

      {/* Right forewing & hindwing */}
      <path
        d="M610 220 C780 40, 1120 70, 1145 290 C1165 450, 940 510, 615 450"
        fill="url(#bf-wing-r)"
        fillOpacity="0.12"
        stroke="url(#bf-wing-r)"
        strokeWidth="2"
      />
      <path
        d="M615 470 C890 490, 1080 560, 1025 745 C975 890, 740 830, 612 610"
        fill="url(#bf-wing-r)"
        fillOpacity="0.09"
        stroke="url(#bf-wing-r)"
        strokeWidth="2"
      />

      {/* Subtle wing veins */}
      <g stroke="#c6ff00" strokeOpacity="0.18" strokeWidth="1.2" fill="none">
        <path d="M585 320 Q340 240 120 260" />
        <path d="M585 360 Q360 360 150 390" />
        <path d="M585 560 Q380 620 230 700" />
        <path d="M615 320 Q860 240 1080 260" />
        <path d="M615 360 Q840 360 1050 390" />
        <path d="M615 560 Q820 620 970 700" />
      </g>
    </svg>
  );
}

/** Decorative SVG radial petals and stem rendered behind the Flower pattern. */
export function FlowerBackdrop() {
  const angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
    >
      <defs>
        <radialGradient id="fl-core" cx="50%" cy="42%" r="45%">
          <stop offset="0%" stopColor="#c6ff00" stopOpacity="0.3" />
          <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="500" cy="420" r="380" fill="url(#fl-core)" />

      {/* 12 radiating flower petals */}
      <g transform="translate(500 420)" fill="none" stroke="#c6ff00" strokeOpacity="0.22" strokeWidth="1.5">
        {angles.map((deg) => (
          <path
            key={deg}
            d="M0 0 C-75 -130, -65 -310, 0 -385 C65 -310, 75 -130, 0 0 Z"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>

      {/* Stem & leaves */}
      <g fill="none" stroke="#34d399" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round">
        <path d="M500 780 L500 990" />
        <path d="M500 900 C430 850, 370 860, 355 905 C405 925, 455 920, 500 900 Z" />
        <path d="M500 870 C570 820, 630 830, 645 875 C595 895, 545 890, 500 870 Z" />
      </g>
    </svg>
  );
}
