import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "../../Button.js";
import { ButtonGroup } from "../../ButtonGroup.js";
import { ScrollArea } from "../../ScrollArea.js";
import { isCoordinate, markerIcon } from "../utils/geoMap.js";
import type { JSX } from "react";
import type { FitBoundsOptions, Map as LeafletMap, Marker as LeafletMarker } from "leaflet";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { card, field, mono } from "./constants.js";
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
interface IZoomLimits {
  canZoomIn: boolean;
  canZoomOut: boolean;
}
type LeafletModule = typeof import("leaflet");
type Coordinate = [lat: number, lng: number];
const DEFAULT_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const DEFAULT_ATTRIBUTION = "© OpenStreetMap contributors";

function mapPadding(
  map: LeafletMap,
  zoom: HTMLElement | null,
): Pick<FitBoundsOptions, "paddingTopLeft" | "paddingBottomRight"> {
  // Keep full markers clear of the map edge, the zoom controls, and the attribution strip.
  const edge = 12;
  const attribution = map.attributionControl?.getContainer()?.offsetHeight ?? 0;
  const side = Math.min(map.getSize().x / 3, (zoom?.offsetWidth ?? 0) + 8 + edge);
  const isRtl = getComputedStyle(map.getContainer()).direction === "rtl";
  return {
    paddingTopLeft: [isRtl ? edge : side, edge],
    paddingBottomRight: [isRtl ? side : edge, attribution + edge],
  };
}

export function GeoMap({
  places,
  routes,
  circles,
  focusIds,
  onViewportChange,
  selectedId,
  onSelect,
  theme = "auto",
  tileUrl,
  attribution,
  height = 260,
  showPlaces = true,
  variant = "default",
  ...props
}: IGeoMapProps): JSX.Element {
  const viewportCallbackRef = useRef(onViewportChange);
  viewportCallbackRef.current = onViewportChange;
  const containerRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const leafletRef = useRef<LeafletModule | null>(null);
  const markersRef = useRef(new Map<string, LeafletMarker>());
  const [mapReady, setMapReady] = useState(false);
  const [zoomLimits, setZoomLimits] = useState<IZoomLimits>({ canZoomIn: true, canZoomOut: true });
  const mapContent = useMemo(() => {
    const validPlaces = places.filter((place) => isCoordinate(place.lat, place.lng));
    const focusPoints = validPlaces
      .filter((place) => focusIds?.includes(place.id))
      .map((place) => [place.lat, place.lng] satisfies Coordinate);
    const routePoints: Coordinate[] = [];
    const validRoutes =
      routes
        ?.map((route) => {
          const points = route.points
            .filter(([lat, lng]) => isCoordinate(lat, lng))
            .map(([lat, lng]) => [lat, lng] satisfies Coordinate);
          routePoints.push(...points);
          return { ...route, points };
        })
        .filter((route) => route.points.length > 1) ?? [];
    return {
      signature: JSON.stringify([
        places.map((place) => [place.id, place.lat, place.lng, place.label, place.description, place.marker]),
        routes?.map((route) => [route.id, route.points, route.label]) ?? [],
        circles?.map((circle) => [circle.id, circle.lat, circle.lng, circle.radiusMeters, circle.label]) ?? [],
        focusIds ?? [],
      ]),
      focusPoints,
      validCircles:
        circles?.filter(
          (circle) =>
            isCoordinate(circle.lat, circle.lng) && Number.isFinite(circle.radiusMeters) && circle.radiusMeters > 0,
        ) ?? [],
      validPlaces,
      routePoints,
      validRoutes,
    };
  }, [places, routes, circles, focusIds]);
  const { signature: contentSignature, validPlaces } = mapContent;
  const mapContentRef = useRef(mapContent);
  mapContentRef.current = mapContent;
  const resolvedTileUrl = tileUrl ?? DEFAULT_TILE_URL;
  const resolvedAttribution = attribution ?? DEFAULT_ATTRIBUTION;
  const [uncontrolledSelectedId, setUncontrolledSelectedId] = useState<string | undefined>(() => validPlaces[0]?.id);
  const activeId =
    selectedId ??
    (validPlaces.some((place) => place.id === uncontrolledSelectedId) ? uncontrolledSelectedId : validPlaces[0]?.id);
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;
  const selectPlace = useCallback(
    (place: IGeoMapPlace) => {
      if (selectedId === undefined) setUncontrolledSelectedId(place.id);
      onSelect?.(place.id);
      const map = mapRef.current;
      map?.panInside([place.lat, place.lng], mapPadding(map, zoomRef.current));
    },
    [onSelect, selectedId],
  );
  const selectPlaceRef = useRef(selectPlace);
  selectPlaceRef.current = selectPlace;
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    let cancelled = false;
    let map: LeafletMap | null = null;
    let resizeObserver: ResizeObserver | null = null;
    setMapReady(false);
    void (async () => {
      const leaflet = await import("leaflet");
      if (cancelled) return;
      leafletRef.current = leaflet;
      map = leaflet.map(container, { keyboard: true, zoomControl: false });
      mapRef.current = map;
      const observedMap = map;
      map.on("zoomend", () => {
        const zoom = observedMap.getZoom();
        setZoomLimits({ canZoomIn: zoom < observedMap.getMaxZoom(), canZoomOut: zoom > observedMap.getMinZoom() });
      });
      map.on("moveend", () => {
        const bounds = observedMap.getBounds();
        viewportCallbackRef.current?.({
          zoom: observedMap.getZoom(),
          north: bounds.getNorth(),
          south: bounds.getSouth(),
          east: bounds.getEast(),
          west: bounds.getWest(),
        });
      });
      leaflet.tileLayer(resolvedTileUrl).addTo(map);
      // Leaflet only tracks window resizes; a filled or resizable parent resizes the container on its own.
      const resizedMap = map;
      resizeObserver = new ResizeObserver(() => resizedMap.invalidateSize());
      resizeObserver.observe(container);
      setMapReady(true);
    })();
    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      if (mapRef.current === map) mapRef.current = null;
      map?.remove();
    };
  }, [resolvedTileUrl]);
  useEffect(() => {
    const control = mapRef.current?.attributionControl;
    if (!mapReady || !control) return undefined;
    // Providers such as Google Map Tiles report attribution per viewport; replacing it must not reset the map.
    control.addAttribution(resolvedAttribution);
    return () => {
      control.removeAttribution(resolvedAttribution);
    };
  }, [mapReady, resolvedAttribution]);
  const pannedSelectionRef = useRef(selectedId);
  useEffect(() => {
    if (!mapReady || selectedId === pannedSelectionRef.current) return;
    pannedSelectionRef.current = selectedId;
    const place = mapContentRef.current.validPlaces.find((candidate) => candidate.id === selectedId);
    const map = mapRef.current;
    if (place && map) map.panInside([place.lat, place.lng], mapPadding(map, zoomRef.current));
  }, [mapReady, selectedId]);
  useEffect(() => {
    const leaflet = leafletRef.current;
    const map = mapRef.current;
    if (!leaflet || !map || !mapReady) return;
    const { focusPoints, routePoints, validPlaces, validRoutes, validCircles } = mapContentRef.current;
    const markers = markersRef.current;
    const layer = leaflet.layerGroup().addTo(map);
    const points: Coordinate[] = [
      ...validPlaces.map((place) => [place.lat, place.lng] satisfies Coordinate),
      ...routePoints,
    ];
    const firstCircle = validCircles[0];
    // Circle bounds use Leaflet projection, which needs an initialized view.
    if (firstCircle) map.setView([firstCircle.lat, firstCircle.lng], 13, { animate: false });
    for (const circle of validCircles) {
      const overlay = leaflet
        .circle([circle.lat, circle.lng], {
          radius: circle.radiusMeters,
          color: "var(--primary)",
          fillColor: "var(--primary)",
          fillOpacity: 0.12,
          weight: 2,
        })
        .addTo(layer);
      const label = document.createElement("span");
      label.textContent = circle.label;
      overlay.bindTooltip(label);
      const path = overlay.getElement();
      path?.setAttribute("role", "graphics-symbol");
      path?.setAttribute("aria-label", circle.label);
      path?.setAttribute("tabindex", "0");
      const bounds = overlay.getBounds();
      points.push([bounds.getSouth(), bounds.getWest()], [bounds.getNorth(), bounds.getEast()]);
    }
    const viewPoints = focusPoints.length > 0 ? focusPoints : points;
    const [first] = viewPoints;
    if (viewPoints.length === 1 && first) {
      map.setView(first, 13, { animate: false });
    } else if (viewPoints.length > 1) {
      map.fitBounds(leaflet.latLngBounds(viewPoints), { ...mapPadding(map, zoomRef.current), animate: false });
    } else {
      map.setView([0, 0], 2, { animate: false });
    }
    for (const route of validRoutes) {
      // Map tiles can change brightness under the same route. Both edges stay distinct from each other.
      leaflet.polyline(route.points, { color: "black", weight: 6, interactive: false }).addTo(layer);
      leaflet.polyline(route.points, { color: "white", weight: 4, interactive: false }).addTo(layer);
      const polyline = leaflet
        .polyline(route.points, {
          color: "var(--primary)",
          weight: 2,
        })
        .addTo(layer);
      if (route.label) {
        const label = document.createElement("span");
        label.textContent = route.label;
        polyline.bindTooltip(label);
        const path = polyline.getElement();
        path?.setAttribute("role", "graphics-symbol");
        path?.setAttribute("aria-label", route.label);
        path?.setAttribute("tabindex", "0");
      }
    }
    for (const place of validPlaces) {
      const marker = leaflet
        .marker([place.lat, place.lng], {
          icon: markerIcon(leaflet, place.id === activeIdRef.current, place.marker),
          title: place.label,
        })
        .addTo(layer)
        .on("click", () => selectPlaceRef.current(place));
      markers.set(place.id, marker);
    }
    return () => {
      markers.clear();
      layer.remove();
    };
  }, [contentSignature, mapReady]);
  useEffect(() => {
    const leaflet = leafletRef.current;
    if (!leaflet) return;
    for (const place of mapContentRef.current.validPlaces) {
      markersRef.current.get(place.id)?.setIcon(markerIcon(leaflet, place.id === activeId, place.marker));
    }
  }, [activeId, contentSignature]);
  const isFill = height === "fill";
  const placeList = (
    <ol className={cn("flex flex-col gap-0.5", isFill && "p-0.5 pe-3")}>
      {validPlaces.map((place) => {
        const selected = place.id === activeId;
        return (
          <li key={place.id}>
            <Button
              variant="ghost"
              align="start"
              size="content"
              fullWidth
              className={cn("scroll-m-0.5", selected && "bg-secondary")}
              type="button"
              aria-current={selected || undefined}
              onClick={() => selectPlace(place)}
            >
              <span className="flex w-full min-w-0 items-baseline gap-2">
                {selected && (
                  <span
                    aria-hidden="true"
                    data-slot="geo-map-selection"
                    className="absolute inset-y-1 start-0.5 w-0.5 bg-foreground"
                  />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block text-base leading-5 break-words text-foreground">{place.label}</span>
                  {place.description ? (
                    <span className="block text-sm leading-4 font-normal break-words text-muted-foreground">
                      {place.description}
                    </span>
                  ) : null}
                </span>
                {variant === "default" ? (
                  <span
                    data-slot="geo-map-coordinates"
                    className={cn(mono, "shrink-0 font-normal text-muted-foreground tabular-nums")}
                  >
                    {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
                  </span>
                ) : null}
              </span>
            </Button>
          </li>
        );
      })}
    </ol>
  );
  return (
    <div
      data-testid="GeoMap"
      data-slot="geo-map"
      data-height={isFill ? "fill" : undefined}
      className={cn(
        variant === "flush" ? "flex w-full flex-col" : card,
        "gap-2 overflow-hidden",
        isFill ? "h-full min-h-0" : variant === "default" && "max-w-sm",
      )}
      {...props}
    >
      {/* Its own stacking context keeps the map library's layers under popups over the page. */}
      <div className={cn("relative isolate flex", isFill && "min-h-40 flex-1")}>
        <div
          data-slot="assistant-map"
          data-native-tiles={tileUrl === undefined || undefined}
          ref={containerRef}
          role="region"
          aria-label={`Map of ${validPlaces.length} ${validPlaces.length === 1 ? "place" : "places"}`}
          aria-busy={!mapReady || undefined}
          style={isFill ? undefined : { height }}
          data-theme={theme}
          className={cn(field, "relative min-w-0 flex-1 overflow-hidden rounded-md")}
        >
          {!mapReady ? (
            <span className="text-muted-foreground absolute inset-0 flex items-center justify-center text-sm">
              Loading map
            </span>
          ) : null}
        </div>

        <ButtonGroup
          ref={zoomRef}
          orientation="vertical"
          className="absolute start-2 top-2 z-1000 rounded-sm ring-1 ring-foreground outline-1 outline-offset-1 outline-background"
          aria-label="Zoom"
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Zoom in"
            focusableWhenDisabled
            disabled={!mapReady || !zoomLimits.canZoomIn}
            onClick={() => mapRef.current?.zoomIn()}
          >
            <PlusIcon aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Zoom out"
            focusableWhenDisabled
            disabled={!mapReady || !zoomLimits.canZoomOut}
            onClick={() => mapRef.current?.zoomOut()}
          >
            <MinusIcon aria-hidden="true" />
          </Button>
        </ButtonGroup>
      </div>

      {showPlaces &&
        validPlaces.length > 0 &&
        (isFill ? <ScrollArea className="max-h-[40%]">{placeList}</ScrollArea> : placeList)}
    </div>
  );
}
