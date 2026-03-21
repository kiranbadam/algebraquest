"use client";

interface LogoProps {
  size?: "sm" | "lg";
}

export default function Logo({ size = "sm" }: LogoProps) {
  const isLarge = size === "lg";
  const svgSize = isLarge ? 52 : 28;
  const fontSize = isLarge ? "text-4xl" : "text-xl";
  const xFontSize = isLarge ? "text-2xl" : "text-sm";
  const xTop = isLarge ? "top-2" : "top-0.5";
  const xLeft = isLarge ? "left-3" : "left-1.5";

  return (
    <span
      className={`inline-flex items-center gap-1 font-[family-name:var(--font-heading)] font-extrabold ${fontSize}`}
    >
      <span className="relative inline-block animate-scan">
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 52 52"
          fill="none"
        >
          <circle
            cx="22"
            cy="22"
            r="16"
            stroke="#00d2ff"
            strokeWidth="3"
            fill="rgba(0,210,255,0.06)"
          />
          <line
            x1="34"
            y1="34"
            x2="48"
            y2="48"
            stroke="#00d2ff"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`absolute ${xTop} ${xLeft} font-serif italic font-bold text-gold animate-x-pulse ${xFontSize}`}
          style={{ filter: "drop-shadow(0 0 6px rgba(255,215,0,0.5))" }}
        >
          x
        </span>
      </span>
      <span>
        <span className="bg-gradient-to-r from-cyan to-cyan-dark bg-clip-text text-transparent">
          Algebra
        </span>
        <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
          Quest
        </span>
      </span>
    </span>
  );
}
