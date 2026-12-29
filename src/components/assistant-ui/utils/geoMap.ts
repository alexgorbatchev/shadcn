type LeafletModule = typeof import("leaflet");
export function isCoordinate(lat: number, lng: number) {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

/** A dot, or a pin wide enough for its short text, such as a stop's number. */
export function markerIcon(leaflet: LeafletModule, selected: boolean, text?: string) {
  const marker = document.createElement("span");
  marker.dataset.slot = "assistant-map-marker";
  marker.dataset.selected = String(selected);
  const size = selected ? 16 : 10;
  let iconSize: [width: number, height: number] = [size, size];
  if (text !== undefined) {
    marker.dataset.labelled = "";
    // The marker button keeps the place's name from its title.
    marker.ariaHidden = "true";
    marker.textContent = text;
    const height = selected ? 26 : 22;
    iconSize = [Math.max(height, text.length * 8 + 10), height];
  }
  return leaflet.divIcon({
    className: "geo-map-marker",
    html: marker,
    iconSize,
    iconAnchor: [iconSize[0] / 2, iconSize[1] / 2],
  });
}
