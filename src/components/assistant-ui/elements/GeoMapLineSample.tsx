import type { JSX } from "react";
import { lineStroke, type GeoMapLine } from "../utils/geoMap.js";

interface IGeoMapLineSampleProps {
  line: GeoMapLine;
}

/** A short piece of a map route, drawn the way the map draws it on any tiles. */
export function GeoMapLineSample({ line }: IGeoMapLineSampleProps): JSX.Element {
  const { weight, dashArray, lineCap } = lineStroke(line);
  const ends = { x1: 4, x2: 36, y1: 4, y2: 4 };
  return (
    <svg aria-hidden="true" data-line={line} viewBox="0 0 40 8" className="h-2 w-10 shrink-0" fill="none">
      <line {...ends} stroke="black" strokeWidth={6} strokeLinecap="round" />
      <line {...ends} stroke="white" strokeWidth={4} strokeLinecap="round" />
      <line
        {...ends}
        stroke="var(--primary)"
        strokeWidth={weight}
        strokeDasharray={dashArray}
        strokeLinecap={lineCap}
      />
    </svg>
  );
}
