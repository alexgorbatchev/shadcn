import type { PolylineOptions } from "leaflet";

type LeafletModule = typeof import("leaflet");

export type GeoMapLine = "solid" | "dashed" | "dotted" | "dash-dot";
type LineStroke = Pick<PolylineOptions, "lineCap"> & { weight: number; dashArray?: string | undefined };

// Broken lines are heavier so that single dots and dashes stay visible on their white bed.
const LINE_STROKES: Record<GeoMapLine, LineStroke> = {
  solid: { weight: 2 },
  dashed: { weight: 3, dashArray: "10 6", lineCap: "butt" },
  dotted: { weight: 4, dashArray: "0 8", lineCap: "round" },
  "dash-dot": { weight: 3, dashArray: "10 5 2 5", lineCap: "butt" },
};

/** The colored stroke of a map route, drawn over its black and white bed. */
export function lineStroke(line: GeoMapLine = "solid"): LineStroke {
  return LINE_STROKES[line];
}

export function isCoordinate(lat: number, lng: number) {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

export interface IMarkerLook {
  selected: boolean;
  highlighted: boolean;
  text?: string | undefined;
}

/** A dot, or a pin wide enough for its short text, such as a stop's number. */
export function markerIcon(leaflet: LeafletModule, { selected, highlighted, text }: IMarkerLook) {
  const marker = document.createElement("span");
  marker.dataset.slot = "assistant-map-marker";
  marker.dataset.selected = String(selected);
  marker.dataset.highlighted = String(highlighted);
  const isLarge = selected || highlighted;
  const size = isLarge ? 16 : 10;
  let iconSize: [width: number, height: number] = [size, size];
  if (text !== undefined) {
    marker.dataset.labelled = "";
    // The marker button keeps the place's name from its title.
    marker.ariaHidden = "true";
    marker.textContent = text;
    const height = isLarge ? 26 : 22;
    iconSize = [Math.max(height, text.length * 8 + 10), height];
  }
  return leaflet.divIcon({
    className: "geo-map-marker",
    html: marker,
    iconSize,
    iconAnchor: [iconSize[0] / 2, iconSize[1] / 2],
  });
}
