import { type GeoMapLine } from "../utils/geoMap.js";
import type { JSX, ReactNode } from "react";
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
    /** How the line is drawn, so that kinds of routes differ without color; `solid` by default. */
    line?: GeoMapLine | undefined;
}
/** One kind of line in the legend, such as a dotted line for walks. */
export interface IGeoMapLegendEntry {
    line: GeoMapLine;
    label: string;
}
export interface IGeoMapProps extends Omit<ComponentProps<"div">, "children" | "onSelect" | "className" | "style"> {
    places: readonly IGeoMapPlace[];
    routes?: readonly IGeoMapRoute[] | undefined;
    /** Geographic radius overlays, in meters; the initial view includes their full bounds. */
    circles?: readonly IGeoMapCircle[] | undefined;
    /** Says what each kind of line stands for, below the map. */
    legend?: readonly IGeoMapLegendEntry[] | undefined;
    /** Places and routes the initial view fits, such as a day's stops without a distant start; everything by default. */
    focusIds?: readonly string[] | undefined;
    /** Reports the visible bounds after fitting, panning, or zooming, for viewport attribution. */
    onViewportChange?: ((viewport: IGeoMapViewport) => void) | undefined;
    /** The selected place, or `null` for none. Leave it out to let the map keep the selection itself. */
    selectedId?: string | null | undefined;
    /** A place to point out without selecting it or moving the map, such as the one hovered in a list. */
    highlightedId?: string | null | undefined;
    /**
     * How the map follows `selectedId`: `visible` moves only when the place is out of view, `center` zooms in on it and
     * returns to the initial view when the selection is cleared.
     */
    selectionView?: "visible" | "center" | undefined;
    /** Names a button, shown once the view has moved, that returns to the initial view, such as "Reset to full route". */
    resetLabel?: string | undefined;
    /** Runs when that button is pressed. */
    onReset?: (() => void) | undefined;
    /** Controls in the map's top corner opposite the zoom buttons, such as one that opens a larger map. */
    controls?: ReactNode;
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
export declare function GeoMap({ places, routes, circles, legend, focusIds, onViewportChange, selectedId, highlightedId, selectionView, resetLabel, onReset, controls, onSelect, theme, tileUrl, attribution, height, showPlaces, variant, ...props }: IGeoMapProps): JSX.Element;
