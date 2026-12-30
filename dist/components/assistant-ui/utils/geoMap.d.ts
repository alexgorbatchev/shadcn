type LeafletModule = typeof import("leaflet");
export declare function isCoordinate(lat: number, lng: number): boolean;
export interface IMarkerLook {
    selected: boolean;
    highlighted: boolean;
    text?: string | undefined;
}
/** A dot, or a pin wide enough for its short text, such as a stop's number. */
export declare function markerIcon(leaflet: LeafletModule, { selected, highlighted, text }: IMarkerLook): import("leaflet").DivIcon;
export {};
