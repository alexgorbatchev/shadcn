type LeafletModule = typeof import("leaflet");
export declare function isCoordinate(lat: number, lng: number): boolean;
export declare function markerIcon(leaflet: LeafletModule, selected: boolean): import("leaflet").DivIcon;
export {};
