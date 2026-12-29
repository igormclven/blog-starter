import type { CSSProperties, ReactNode } from "react";

import { COVERS, type CoverVariant } from "@/lib/covers";
import { cn } from "@/lib/cn";

function Aurora() {
  return (
    <>
      <path
        d="M-40 268C86 84 226 318 366 146S584 48 700 130"
        fill="none"
        stroke="currentColor"
        strokeWidth="58"
        opacity="0.82"
      />
      <path
        d="M-30 306C102 152 228 346 386 190S610 96 700 172"
        fill="none"
        stroke="var(--highlight)"
        strokeWidth="24"
        opacity="0.85"
      />
      <path
        d="M-20 224C92 66 240 258 372 106S590 16 690 76"
        fill="none"
        stroke="var(--cover-paper)"
        strokeWidth="6"
        opacity="0.8"
      />
      <circle cx="522" cy="74" r="34" className="post-cover-paper" />
      <circle cx="522" cy="74" r="12" fill="currentColor" />
    </>
  );
}

function Trama() {
  return (
    <>
      {Array.from({ length: 11 }, (_, index) => (
        <line
          key={index}
          x1={-40 + index * 76}
          y1={360}
          x2={120 + index * 76}
          y2={0}
          stroke="currentColor"
          strokeWidth="3"
          opacity={index % 3 === 0 ? 0.85 : 0.28}
        />
      ))}
      <circle cx="458" cy="160" r="98" className="post-cover-paper" />
      <circle
        cx="458"
        cy="160"
        r="98"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
      />
      <circle cx="458" cy="160" r="46" fill="currentColor" />
      <rect
        x="62"
        y="230"
        width="170"
        height="58"
        rx="29"
        className="post-cover-paper"
      />
      <rect x="86" y="250" width="88" height="18" rx="9" fill="currentColor" />
    </>
  );
}

function Ondas() {
  return (
    <>
      {Array.from({ length: 7 }, (_, index) => {
        const y = 68 + index * 38;
        const opacity = index % 2 === 0 ? 0.82 : 0.32;
        return (
          <path
            key={index}
            d={`M-20 ${y} C 90 ${y - 68}, 170 ${y + 68}, 280 ${y} S 470 ${y - 68}, 580 ${y} S 660 ${y + 20}, 700 ${y - 10}`}
            fill="none"
            stroke={index === 3 ? "var(--highlight)" : "currentColor"}
            strokeWidth={index === 3 ? 16 : 6}
            opacity={opacity}
          />
        );
      })}
      <circle cx="514" cy="108" r="46" className="post-cover-paper" />
      <circle cx="514" cy="108" r="16" fill="currentColor" />
    </>
  );
}

function Constelacion() {
  const points: Array<[number, number, number]> = [
    [104, 236, 12],
    [188, 138, 8],
    [284, 202, 16],
    [360, 104, 9],
    [448, 186, 13],
    [536, 114, 10],
    [530, 264, 7],
    [332, 288, 8],
    [206, 292, 6],
  ];
  return (
    <>
      <polyline
        points="104,236 188,138 284,202 360,104 448,186 536,114"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.6"
      />
      <polyline
        points="284,202 332,288 448,186 530,264"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="8 10"
        opacity="0.55"
      />
      <polyline
        points="104,236 206,292 332,288"
        fill="none"
        stroke="var(--highlight)"
        strokeWidth="4"
        opacity="0.9"
      />
      {points.map(([cx, cy, r], index) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill={index === 2 ? "var(--highlight)" : "currentColor"}
          opacity={index % 2 === 0 ? 0.95 : 0.7}
        />
      ))}
      <circle
        cx="592"
        cy="64"
        r="42"
        className="post-cover-paper"
        opacity="0.85"
      />
    </>
  );
}

function Bloques() {
  return (
    <>
      <rect
        x="64"
        y="64"
        width="212"
        height="232"
        rx="18"
        fill="currentColor"
        opacity="0.92"
      />
      <rect
        x="100"
        y="100"
        width="140"
        height="18"
        rx="9"
        className="post-cover-paper"
      />
      <rect
        x="100"
        y="134"
        width="94"
        height="18"
        rx="9"
        className="post-cover-paper"
        opacity="0.65"
      />
      <rect
        x="308"
        y="92"
        width="270"
        height="66"
        rx="14"
        className="post-cover-paper"
      />
      <rect
        x="334"
        y="114"
        width="168"
        height="22"
        rx="11"
        fill="currentColor"
      />
      <rect
        x="308"
        y="174"
        width="164"
        height="122"
        rx="14"
        fill="var(--highlight)"
      />
      <rect
        x="496"
        y="174"
        width="82"
        height="56"
        rx="14"
        fill="currentColor"
        opacity="0.55"
      />
      <rect
        x="496"
        y="246"
        width="82"
        height="50"
        rx="14"
        fill="currentColor"
        opacity="0.85"
      />
      <circle cx="204" cy="232" r="26" className="post-cover-paper" />
    </>
  );
}

function Horizonte() {
  return (
    <>
      <circle cx="320" cy="236" r="118" fill="currentColor" opacity="0.9" />
      <circle cx="320" cy="236" r="64" fill="var(--highlight)" opacity="0.9" />
      {Array.from({ length: 5 }, (_, index) => (
        <rect
          key={index}
          x={40}
          y={236 + index * 18}
          width={560}
          height={index === 0 ? 10 : 6}
          rx="5"
          className="post-cover-paper"
          opacity={0.92}
        />
      ))}
      <path
        d="M48 92c58 0 58 42 116 42s58-42 116-42 58 42 116 42 58-42 116-42 58 42 116 42"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        opacity="0.6"
      />
      <circle cx="106" cy="122" r="18" className="post-cover-paper" />
    </>
  );
}

function Pliegues() {
  return (
    <>
      {Array.from({ length: 5 }, (_, index) => {
        const offset = index * 46;
        return (
          <polyline
            key={index}
            points={`40,${250 - offset} 170,${154 - offset} 300,${250 - offset} 430,${154 - offset} 560,${250 - offset} 640,${188 - offset}`}
            fill="none"
            stroke={index === 2 ? "var(--highlight)" : "currentColor"}
            strokeWidth={index === 2 ? 26 : 12}
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity={index === 2 ? 0.92 : 0.78 - index * 0.11}
          />
        );
      })}
      <circle cx="96" cy="88" r="34" className="post-cover-paper" />
      <circle cx="96" cy="88" r="11" fill="currentColor" />
    </>
  );
}

const MOTIFS: Record<CoverVariant, () => ReactNode> = {
  aurora: Aurora,
  trama: Trama,
  ondas: Ondas,
  constelacion: Constelacion,
  bloques: Bloques,
  horizonte: Horizonte,
  pliegues: Pliegues,
};

interface PostCoverProps {
  variant: CoverVariant;
  className?: string;
}

export function PostCover({ variant, className }: PostCoverProps) {
  const Motif = MOTIFS[variant];
  const style = { "--cover-accent": COVERS[variant].accent } as CSSProperties;

  return (
    <div
      className={cn("post-cover aspect-[16/9] w-full", className)}
      style={style}
      aria-hidden="true"
      data-cover={variant}
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
      >
        <Motif />
      </svg>
    </div>
  );
}
