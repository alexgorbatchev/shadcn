import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IGeoMapPlace {
    id: string;
    lat: number;
    lng: number;
    label: string;
    description?: string | undefined;
    /** Up to four characters drawn on the place's marker, such as a stop's number, instead of a plain dot. */
    marker?: string | undefined;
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
    /** Places the initial view fits, such as a day's stops without a distant start; everything by default. */
    focusIds?: readonly string[] | undefined;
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
    /**
     * - `default`: a framed card that lists each place with its coordinates.
     * - `embedded`: the framed card at its container's width, without coordinates.
     * - `flush`: as `embedded` without the frame, for a map that is part of a panel.
     */
    variant?: "default" | "embedded" | "flush";
}
export declare function GeoMap({ places, routes, circles, focusIds, onViewportChange, selectedId, onSelect, theme, tileUrl, attribution, height, showPlaces, variant, ...props }: IGeoMapProps): JSX.Element;
