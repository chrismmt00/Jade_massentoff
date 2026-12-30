import { useId } from "react";
import { chromeStops, emblem, EMBLEM_VIEWBOX } from "@/lib/emblem";

export default function Emblem({ className = "", title }) {
  const id = useId();
  const metal = `url(#${id}m)`;
  const blood = `url(#${id}b)`;

  return (
    <svg
      viewBox={EMBLEM_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`${id}m`} gradientUnits="userSpaceOnUse" x1="280" y1="30" x2="650" y2="1200">
          {chromeStops.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <radialGradient id={`${id}b`} cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ff7a6e" />
          <stop offset="0.3" stopColor="#d01c22" />
          <stop offset="1" stopColor="#4d0509" />
        </radialGradient>
      </defs>
      <g fill={metal}>
        <path d={emblem.arc} />
        <path d={emblem.crown} />
        {emblem.crownBalls.map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
        <path d={emblem.spadeLeft} />
        <path d={emblem.spadeRight} />
        <path d={emblem.spear} />
        <path d={emblem.letter} />
      </g>
      <path d={emblem.curls} fill="none" stroke={metal} strokeWidth="6" strokeLinecap="round" />
      <path d={emblem.gem} fill="#08080a" />
      {emblem.gems.map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill="#08080a" />
      ))}
      <g fill={blood}>
        <path d={emblem.arcTips} />
        <path d={emblem.spike} />
        <circle className="emblem-ball" cx={emblem.ball.cx} cy={emblem.ball.cy} r={emblem.ball.r} />
      </g>
    </svg>
  );
}
