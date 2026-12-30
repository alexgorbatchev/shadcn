import type { PolylineOptions } from "leaflet";
type LeafletModule = typeof import("leaflet");
export type GeoMapLine = "solid" | "dashed" | "dotted" | "dash-dot";
type LineStroke = Pick<PolylineOptions, "lineCap"> & {
    weight: number;
    dashArray?: string | undefined;
};
/** The colored stroke of a map route, drawn over its black and white bed. */
export declare function lineStroke(line?: GeoMapLine): LineStroke;
export declare function isCoordinate(lat: number, lng: number): boolean;
export interface IMarkerLook {
    selected: boolean;
    highlighted: boolean;
    text?: string | undefined;
}
/** A dot, or a pin wide enough for its short text, such as a stop's number. */
export declare function markerIcon(leaflet: LeafletModule, { selected, highlighted, text }: IMarkerLook): import("leaflet").DivIcon;
export {};
