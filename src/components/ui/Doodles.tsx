"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "./Reveal";

/**
 * Hand-drawn accents of the design (apricot / teal scribbles).
 * Each one draws itself (stroke animation) when it scrolls into view.
 */
type DoodleProps = {
  className?: string;
  color?: string;
  width?: number;
  delay?: number;
  duration?: number;
  instant?: boolean;
  style?: CSSProperties;
};

function Svg({
  viewBox,
  children,
  className = "",
  delay = 250,
  duration = 1400,
  instant,
  style,
  preserve = "none",
}: DoodleProps & { viewBox: string; children: ReactNode; preserve?: string }) {
  const [ref, shown] = useInView<SVGSVGElement>({ rootMargin: "0px 0px -8% 0px" });
  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio={preserve}
      fill="none"
      aria-hidden
      data-shown={shown || instant ? "" : undefined}
      className={`doodle pointer-events-none ${className}`}
      style={{ ...style, ["--draw-delay" as string]: `${delay}ms`, ["--draw-duration" as string]: `${duration}ms` }}
    >
      {children}
    </svg>
  );
}

const stroke = (color: string, width: number) => ({
  stroke: color,
  strokeWidth: width,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
  pathLength: 1,
});

/** loose double ellipse – logo frame, "LIVE" ring */
export function Ring({ color = "var(--color-apricot)", width = 1.6, ...p }: DoodleProps) {
  return (
    <Svg viewBox="0 0 200 60" {...p}>
      <path
        d="M24 10 C 70 1, 168 2, 192 18 C 206 28, 186 48, 120 54 C 62 59, 6 52, 4 36 C 2 20, 52 8, 112 7 C 150 6, 176 10, 186 14"
        {...stroke(color, width)}
      />
    </Svg>
  );
}

/** single smooth underline (under "ESTHETIC") */
export function Underline({ color = "var(--color-apricot)", width = 3, ...p }: DoodleProps) {
  return (
    <Svg viewBox="0 0 200 20" {...p}>
      <path d="M3 15 C 40 6, 110 3, 197 6 M 40 13 C 90 9, 140 9, 170 10" {...stroke(color, width)} />
    </Svg>
  );
}

/** wavy underline (under "AQUA" on the teal card) */
export function Wave({ color = "#fff", width = 1.6, ...p }: DoodleProps) {
  let d = "M2 12";
  for (let i = 0; i < 12; i++) d += ` q 4 -9 8 0 t 8 0`;
  return (
    <Svg viewBox="0 0 196 20" {...p}>
      <path d={d} {...stroke(color, width)} />
    </Svg>
  );
}

/** zig-zag (under "LARGEST") */
export function Zigzag({ color = "var(--color-apricot)", width = 2, ...p }: DoodleProps) {
  let d = "M2 16";
  for (let i = 0; i < 14; i++) d += ` L ${8 + i * 14} 4 L ${15 + i * 14} 16`;
  return (
    <Svg viewBox="0 0 200 20" {...p}>
      <path d={d} {...stroke(color, width)} />
    </Svg>
  );
}

/** cursive squiggle (under "PHOTO REPORT", "TRADE-IN") */
export function Squiggle({ color = "var(--color-apricot)", width = 2, ...p }: DoodleProps) {
  return (
    <Svg viewBox="0 0 200 30" {...p}>
      <path
        d="M2 20 C 20 6, 34 26, 48 14 C 56 6, 66 26, 78 18 C 86 12, 92 4, 100 12 C 108 22, 118 22, 128 14 C 140 6, 150 24, 164 18 C 176 13, 186 14, 198 16"
        {...stroke(color, width)}
      />
    </Svg>
  );
}

/** several teal loops (around the call button, decorative) */
export function Loops({ color = "var(--color-teal)", width = 2.2, ...p }: DoodleProps) {
  return (
    <Svg viewBox="0 0 200 200" {...p}>
      <path
        d="M100 8 C 160 8, 194 52, 192 102 C 190 156, 148 192, 98 190 C 44 188, 8 150, 10 98 C 12 46, 52 12, 108 14 C 158 16, 186 60, 182 108 C 178 150, 142 182, 96 178"
        {...stroke(color, width)}
      />
    </Svg>
  );
}

/** small hand circle (around "#2") */
export function Circle({ color = "var(--color-ink)", width = 1.8, ...p }: DoodleProps) {
  return (
    <Svg viewBox="0 0 100 100" {...p}>
      <path
        d="M58 10 C 86 12, 96 38, 90 62 C 84 86, 56 96, 32 88 C 10 80, 4 52, 14 32 C 24 12, 52 6, 74 16"
        {...stroke(color, width)}
      />
    </Svg>
  );
}

/** quick check mark */
export function Tick({ color = "var(--color-teal)", width = 3, ...p }: DoodleProps) {
  return (
    <Svg viewBox="0 0 100 100" preserve="xMidYMid meet" {...p}>
      <path d="M14 52 C 24 60, 34 72, 42 84 C 54 56, 70 30, 92 8" {...stroke(color, width)} />
      <path d="M30 40 C 12 52, 12 82, 40 90 C 70 98, 92 76, 86 50" {...stroke(color, width * 0.6)} />
    </Svg>
  );
}
