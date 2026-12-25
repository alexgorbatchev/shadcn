import type { ReactElement } from "react";

// Each contour samples the same folded surface. The close lines at a fold form the shadows.
const contours = Array.from({ length: 81 }, (_, index) => {
  const t = index / 80;
  const bend = Math.sin(Math.PI * t);
  return `M -5 ${165 + t * 42}
    C 83 ${168 + 104 * t}, 120 ${28 + 298 * t}, 232 ${47 + 211 * t}
    S 362 ${305 - 270 * t - 80 * bend}, 477 ${239 - 185 * t + 40 * bend}
    S 576 ${78 + 123 * t}, 650 ${95 + 72 * t}`;
});

export function Wave(): ReactElement {
  return (
    <svg className="wave" viewBox="0 0 640 320" fill="none" aria-hidden>
      <defs>
        <pattern id="paper" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle r="1" cx="8" cy="8" fill="var(--muted-foreground)" opacity=".28" />
        </pattern>
        <linearGradient id="ink">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".25" stopColor="currentColor" />
          <stop offset=".75" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="320" fill="url(#paper)" />
      <g stroke="url(#ink)" strokeWidth="1.25">
        {contours.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path
        stroke="var(--muted-foreground)"
        d="M2 8h12m-6 -6v12 M626 8h12m-6 -6v12 M2 312h12m-6 -6v12 M626 312h12m-6 -6v12"
      />
    </svg>
  );
}
