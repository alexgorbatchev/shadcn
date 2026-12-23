import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IGeoMapPlace {
    id: string;
    lat: number;
    lng: number;
    label: string;
    description?: string | undefined;
}
export interface IGeoMapViewport {
    zoom: number;
    north: number;
    south: number;
    east: number;
    west: number;
}
export interface IGeoMapCircle {
    id: string;
    lat: number;
    lng: number;
    radiusMeters: number;
    label: string;
}
export interface IGeoMapRoute {
    id: string;
    points: readonly (readonly [lat: number, lng: number])[];
    label?: string | undefined;
}
export interface IGeoMapProps extends Omit<ComponentProps<"div">, "children" | "onSelect" | "className" | "style"> {
    places: readonly IGeoMapPlace[];
    routes?: readonly IGeoMapRoute[] | undefined;
    /** Geographic radius overlays, in meters; the initial view includes their full bounds. */
    circles?: readonly IGeoMapCircle[] | undefined;
    /** Reports the visible bounds after fitting, panning, or zooming, for viewport attribution. */
    onViewportChange?: ((viewport: IGeoMapViewport) => void) | undefined;
    selectedId?: string | undefined;
    onSelect?: ((id: string) => void) | undefined;
    theme?: "light" | "dark" | "auto" | undefined;
    /** Leaflet URL template such as `/api/tiles/{z}/{x}/{y}`; relative same-origin proxy URLs work. */
    tileUrl?: string | undefined;
    /** Provider attribution HTML for the map's attribution control; updating it keeps the map and its view. */
    attribution?: string | undefined;
    /** Map height in pixels, or `fill` to fill the parent's height with the place list scrolling below the map. */
    height?: number | "fill" | undefined;
    /** Show the selectable place list below the map. */
    showPlaces?: boolean | undefined;
    variant?: "default" | "embedded";
}
export declare function GeoMap({ places, routes, circles, onViewportChange, selectedId, onSelect, theme, tileUrl, attribution, height, showPlaces, variant, ...props }: IGeoMapProps): JSX.Element;
