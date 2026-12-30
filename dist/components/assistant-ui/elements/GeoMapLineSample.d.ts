import type { JSX } from "react";
import { type GeoMapLine } from "../utils/geoMap.js";
interface IGeoMapLineSampleProps {
    line: GeoMapLine;
}
/** A short piece of a map route, drawn the way the map draws it on any tiles. */
export declare function GeoMapLineSample({ line }: IGeoMapLineSampleProps): JSX.Element;
export {};
