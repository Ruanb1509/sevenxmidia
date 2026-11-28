import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Diagramas de linha animados dos cards de recursos (substituem os emojis).
 * Traço em muted-foreground, ponto ativo na cor de destaque.
 */
const Svg = ({ children, viewBox = "0 0 160 80" }) => (
  <svg
    viewBox={viewBox}
    fill="none"
    stroke="hsl(var(--muted-foreground))"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-20 w-40"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ACCENT = "hsl(var(--accent))";
const loop = (duration, extra = {}) => ({
  duration,
  repeat: Infinity,
  ease: "easeInOut",
  ...extra,
});

export const BarsGlyph = () => {
  const reduce = useReducedMotion();
  const heights = [22, 38, 30, 52, 44, 62];
  return (
    <Svg>
      <path d="M12 70H148" />
      {heights.map((hgt, i) => (
        <motion.rect
          key={hgt}
          x={22 + i * 21}
          width="11"
          rx="1"
          stroke={i === heights.length - 1 ? ACCENT : undefined}
          initial={{ y: 70 - hgt, height: hgt }}
          animate={
            reduce
              ? undefined
              : { y: [70 - hgt, 70 - hgt * 0.6, 70 - hgt], height: [hgt, hgt * 0.6, hgt] }
          }
          transition={loop(2.6, { delay: i * 0.18 })}
        />
      ))}
    </Svg>
  );
};

export const BranchGlyph = () => {
  const reduce = useReducedMotion();
  const paths = [
    "M10 40 H60 C85 40 85 14 110 14 H150",
    "M10 40 H150",
    "M10 40 H60 C85 40 85 66 110 66 H150",
  ];
  return (
    <Svg>
      {paths.map((d) => (
        <path key={d} d={d} strokeDasharray="2 4" />
      ))}
      <circle cx="60" cy="40" r="5" stroke={ACCENT} />
      {[14, 40, 66].map((cy) => (
        <circle key={cy} cx="150" cy={cy} r="3" />
      ))}
      {!reduce &&
        paths.map((d, i) => (
          <circle key={d} r="2.5" fill={ACCENT} stroke="none">
            <animateMotion dur="2.7s" begin={`${i * 0.9}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}
    </Svg>
  );
};

export const PulseGlyph = () => {
  const reduce = useReducedMotion();
  const d = "M8 40 H52 L62 18 L76 62 L88 30 L96 40 H152";
  return (
    <Svg>
      <path d={d} opacity="0.35" />
      <motion.path
        d={d}
        stroke={ACCENT}
        strokeWidth="1.5"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={reduce ? undefined : { pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={loop(2.2, { ease: "easeOut", times: [0, 0.7, 1] })}
      />
    </Svg>
  );
};

export const ShieldGlyph = () => {
  const reduce = useReducedMotion();
  return (
    <Svg>
      <motion.circle
        cx="80"
        cy="40"
        r="30"
        strokeDasharray="3 5"
        style={{ transformOrigin: "80px 40px" }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />
      <circle cx="80" cy="40" r="17" />
      <circle cx="80" cy="40" r="3" fill={ACCENT} stroke="none" />
    </Svg>
  );
};

export const LinkGlyph = () => {
  const reduce = useReducedMotion();
  return (
    <Svg>
      <circle cx="46" cy="40" r="17" />
      <circle cx="114" cy="40" r="17" />
      <path d="M63 40 H97" strokeDasharray="3 4" />
      {!reduce && (
        <circle r="2.5" fill={ACCENT} stroke="none">
          <animateMotion
            dur="2.4s"
            repeatCount="indefinite"
            path="M63 40 H97 H63"
            calcMode="linear"
          />
        </circle>
      )}
    </Svg>
  );
};

export const TrendGlyph = () => {
  const reduce = useReducedMotion();
  const d =
    "M6 66 C40 62 60 58 90 50 S150 46 180 36 S250 30 290 18 L314 10";
  return (
    <svg
      viewBox="0 0 320 76"
      fill="none"
      strokeLinecap="round"
      className="h-20 w-full max-w-md"
      aria-hidden="true"
    >
      {[18, 38, 58].map((y) => (
        <path key={y} d={`M6 ${y}H314`} stroke="hsl(var(--border))" strokeDasharray="2 6" />
      ))}
      <motion.path
        d={d}
        stroke={ACCENT}
        strokeWidth="1.5"
        initial={{ pathLength: reduce ? 1 : 0 }}
        whileInView={reduce ? undefined : { pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut" }}
      />
      <circle cx="314" cy="10" r="3" fill={ACCENT} />
    </svg>
  );
};
