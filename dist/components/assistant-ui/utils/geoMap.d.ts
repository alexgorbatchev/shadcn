type LeafletModule = typeof import("leaflet");
export declare function isCoordinate(lat: number, lng: number): boolean;
/** A dot, or a pin wide enough for its short text, such as a stop's number. */
export declare function markerIcon(leaflet: LeafletModule, selected: boolean, text?: string): import("leaflet").DivIcon;
export {};
