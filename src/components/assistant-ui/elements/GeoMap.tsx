import { MinusIcon, PlusIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "../../Button.js";
import { ButtonGroup } from "../../ButtonGroup.js";
import { ScrollArea } from "../../ScrollArea.js";
import {
  heaviestCell,
  isCoordinate,
  lineStroke,
  markerIcon,
  type GeoMapLine,
  type HeatPixel,
} from "../utils/geoMap.js";
import { GeoMapLineSample } from "./GeoMapLineSample.js";
import type { JSX, ReactNode } from "react";
import type {
  FitBoundsOptions,
  Layer as LeafletLayer,
  LayerGroup as LeafletLayerGroup,
  LayerOptions,
  Map as LeafletMap,
  Marker as LeafletMarker,
} from "leaflet";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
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
  /** How the line is drawn, so that kinds of routes differ without color; `solid` by default. */
  line?: GeoMapLine | undefined;
}
/** A point of the heat map, such as where something was recorded. */
export interface IGeoMapHeatPoint {
  lat: number;
  lng: number;
  /** How much the point adds to the heat where it lies; 1 by default. */
  weight?: number | undefined;
}
/** The options the map gives the heat layer. */
export interface IGeoMapHeatLayerOptions extends LayerOptions {
  radius: number;
  blur: number;
  minOpacity: number;
  max: number;
  maxZoom: number;
  gradient: Record<number, string>;
}
/**
 * A heat layer such as `leaflet.heat`'s `HeatLayer`. The map checks that it is a Leaflet layer before adding it:
 * `leaflet.heat` types its layer against Leaflet 2, so under Leaflet 1.9 types it does not appear to be one.
 */
export interface IGeoMapHeatLayer {
  setOptions(options: Partial<IGeoMapHeatLayerOptions>): unknown;
}
/** The module that provides the heat layer, such as `leaflet.heat`. */
export interface IGeoMapHeatModule {
  HeatLayer: new (
    latlngs: [lat: number, lng: number, weight: number][],
    options: IGeoMapHeatLayerOptions,
  ) => IGeoMapHeatLayer;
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
  /**
   * Points drawn as a heat map while the view is zoomed out further than `heatMaxZoom`. Place markers then hide, except
   * the selected and highlighted ones. The hottest spot in view saturates the color scale, and every point stays
   * visible however light it is. Needs `loadHeatLayer`.
   */
  heat?: readonly IGeoMapHeatPoint[] | undefined;
  /** Loads the heat layer, such as `() => import("leaflet.heat")`; maps without heat do not need the module. */
  loadHeatLayer?: (() => Promise<IGeoMapHeatModule>) | undefined;
  /** The zoom from which place markers replace the heat map; 13, about a town, by default. */
  heatMaxZoom?: number | undefined;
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
interface IZoomLimits {
  canZoomIn: boolean;
  canZoomOut: boolean;
}
type LeafletModule = typeof import("leaflet");
type Coordinate = [lat: number, lng: number];
interface IMapView {
  center: Coordinate;
  zoom: number;
}
const DETAIL_ZOOM = 15;
const HEAT_MAX_ZOOM = 13;
const HEAT_PANE = "geo-map-heat";
// Purple through red to yellow reads as rising heat on both the light and the inverted dark tiles.
const HEAT_LOOK = {
  radius: 18,
  blur: 16,
  // The faintest spot, such as one visit far from anywhere else, stays visible over the tiles.
  minOpacity: 0.45,
  // The light violet start keeps sparse spots visible on near-black dark tiles too.
  gradient: { 0.2: "#a78bfa", 0.45: "#d946ef", 0.65: "#f43f5e", 0.82: "#fb923c", 1: "#fde047" },
} as const;
// The color scale ends at this multiple of the square root of the hottest spot in view, so a hot spot saturates while a
// spot with a tenth of its weight still shows, rather than the busiest place drowning out every other.
const HEAT_SCALE = 2.3;
const CONTROL_FRAME = "rounded-sm ring-1 ring-foreground outline-1 outline-offset-1 outline-background";
const DEFAULT_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const DEFAULT_ATTRIBUTION = "© OpenStreetMap contributors";

function mapPadding(
  map: LeafletMap,
  zoom: HTMLElement | null,
  controls: HTMLElement | null,
): Pick<FitBoundsOptions, "paddingTopLeft" | "paddingBottomRight"> {
  // Keep full markers clear of the map edge, the controls in both top corners, and the attribution strip.
  const edge = 12;
  const attribution = map.attributionControl?.getContainer()?.offsetHeight ?? 0;
  const start = Math.min(map.getSize().x / 3, (zoom?.offsetWidth ?? 0) + 8 + edge);
  const end = controls?.offsetWidth ? Math.min(map.getSize().x / 3, controls.offsetWidth + 8 + edge) : edge;
  const isRtl = getComputedStyle(map.getContainer()).direction === "rtl";
  return {
    paddingTopLeft: [isRtl ? end : start, edge],
    paddingBottomRight: [isRtl ? start : end, attribution + edge],
  };
}

export function GeoMap({
  places,
  routes,
  circles,
  legend,
  focusIds,
  onViewportChange,
  selectedId,
  highlightedId,
  selectionView = "visible",
  resetLabel,
  onReset,
  controls,
  onSelect,
  theme = "auto",
  tileUrl,
  attribution,
  height = 260,
  showPlaces = true,
  variant = "default",
  heat,
  loadHeatLayer,
  heatMaxZoom = HEAT_MAX_ZOOM,
  ...props
}: IGeoMapProps): JSX.Element {
  const viewportCallbackRef = useRef(onViewportChange);
  viewportCallbackRef.current = onViewportChange;
  const containerRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const closingRef = useRef<Promise<void> | null>(null);
  const fitRef = useRef<(() => void) | null>(null);
  const fittedViewRef = useRef<IMapView | null>(null);
  const hasMovedRef = useRef(false);
  const [hasMoved, setHasMoved] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const leafletRef = useRef<LeafletModule | null>(null);
  const markersRef = useRef(new Map<string, LeafletMarker>());
  const markerLayerRef = useRef<LeafletLayerGroup | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const heatPoints = useMemo(
    () =>
      heat
        ?.filter((point) => isCoordinate(point.lat, point.lng) && (point.weight ?? 1) > 0)
        .map((point): [lat: number, lng: number, weight: number] => [point.lat, point.lng, point.weight ?? 1]) ?? [],
    [heat],
  );
  const heatSignature = JSON.stringify(heatPoints);
  const heatPointsRef = useRef(heatPoints);
  heatPointsRef.current = heatPoints;
  const loadHeatLayerRef = useRef(loadHeatLayer);
  loadHeatLayerRef.current = loadHeatLayer;
  const hasHeat = heatPoints.length > 0 && loadHeatLayer !== undefined;
  const showsHeat = hasHeat && zoom !== null && zoom < heatMaxZoom;
  const [mapReady, setMapReady] = useState(false);
  const [zoomLimits, setZoomLimits] = useState<IZoomLimits>({ canZoomIn: true, canZoomOut: true });
  const mapContent = useMemo(() => {
    const validPlaces = places.filter((place) => isCoordinate(place.lat, place.lng));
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
    const focusPoints: Coordinate[] = [
      ...validPlaces
        .filter((place) => focusIds?.includes(place.id))
        .map((place) => [place.lat, place.lng] satisfies Coordinate),
      ...validRoutes.filter((route) => focusIds?.includes(route.id)).flatMap((route) => route.points),
    ];
    return {
      signature: JSON.stringify([
        places.map((place) => [place.id, place.lat, place.lng, place.label, place.description, place.marker]),
        routes?.map((route) => [route.id, route.points, route.label, route.line]) ?? [],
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
  const ownSelectedId = validPlaces.some((place) => place.id === uncontrolledSelectedId)
    ? uncontrolledSelectedId
    : validPlaces[0]?.id;
  const activeId = selectedId === undefined ? ownSelectedId : selectedId;
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;
  const highlightedIdRef = useRef(highlightedId);
  highlightedIdRef.current = highlightedId;
  const selectPlace = useCallback(
    (place: IGeoMapPlace) => {
      if (selectedId === undefined) setUncontrolledSelectedId(place.id);
      onSelect?.(place.id);
      const map = mapRef.current;
      map?.panInside([place.lat, place.lng], mapPadding(map, zoomRef.current, controlsRef.current));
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
    let isZooming = false;
    setMapReady(false);
    void (async () => {
      const leaflet = await import("leaflet");
      await closingRef.current;
      if (cancelled) return;
      leafletRef.current = leaflet;
      map = leaflet.map(container, { keyboard: true, zoomControl: false });
      mapRef.current = map;
      const observedMap = map;
      map.on("zoomstart", () => {
        isZooming = true;
      });
      map.on("zoomend", () => {
        isZooming = false;
        if (cancelled) return;
        const zoom = observedMap.getZoom();
        setZoom(zoom);
        setZoomLimits({ canZoomIn: zoom < observedMap.getMaxZoom(), canZoomOut: zoom > observedMap.getMinZoom() });
      });
      map.on("moveend", () => {
        if (cancelled) return;
        const fitted = fittedViewRef.current;
        if (fitted) {
          const zoom = observedMap.getZoom();
          const offset = observedMap
            .project(observedMap.getCenter(), zoom)
            .distanceTo(observedMap.project(fitted.center, zoom));
          // Leaflet rounds a view to whole pixels.
          hasMovedRef.current = zoom !== fitted.zoom || offset > 2;
          setHasMoved(hasMovedRef.current);
        }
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
      // Over routes and circles, under markers and tooltips; the heat never takes the pointer.
      const heatPane = map.createPane(HEAT_PANE);
      heatPane.style.zIndex = "450";
      heatPane.style.pointerEvents = "none";
      // Leaflet only tracks window resizes; a filled or resizable parent resizes the container on its own.
      const resizedMap = map;
      resizeObserver = new ResizeObserver(() => {
        const shouldFit = !hasMovedRef.current;
        resizedMap.invalidateSize();
        // A view nobody moved keeps fitting the map as its size changes.
        if (shouldFit) fitRef.current?.();
      });
      resizeObserver.observe(container);
      setMapReady(true);
    })();
    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      if (mapRef.current === map) mapRef.current = null;
      fitRef.current = null;
      fittedViewRef.current = null;
      const closing = map;
      if (closing && isZooming) {
        // Leaflet finishes a running zoom on a timer, which fails on a map that is already gone.
        closingRef.current = new Promise((resolve) => {
          closing.once("moveend", () => {
            closing.remove();
            resolve();
          });
        });
      } else {
        closing?.remove();
      }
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
  useEffect(() => {
    const leaflet = leafletRef.current;
    const map = mapRef.current;
    if (!leaflet || !map || !mapReady) return;
    const { focusPoints, routePoints, validPlaces, validRoutes, validCircles } = mapContentRef.current;
    const markers = markersRef.current;
    const layer = leaflet.layerGroup().addTo(map);
    const markerLayer = leaflet.layerGroup().addTo(map);
    markerLayerRef.current = markerLayer;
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
    const fit = (): void => {
      // A map that is not laid out yet has no size to fit; its first resize fits it.
      const size = map.getSize();
      if (size.x === 0 || size.y === 0) {
        map.setView(first ?? [0, 0], first ? 13 : 2, { animate: false });
      } else if (viewPoints.length > 1) {
        map.fitBounds(leaflet.latLngBounds(viewPoints), {
          ...mapPadding(map, zoomRef.current, controlsRef.current),
          animate: false,
        });
      } else {
        map.setView(first ?? [0, 0], first ? 13 : 2, { animate: false });
      }
      const center = map.getCenter();
      fittedViewRef.current = { center: [center.lat, center.lng], zoom: map.getZoom() };
      setZoom(map.getZoom());
      hasMovedRef.current = false;
      setHasMoved(false);
    };
    fitRef.current = fit;
    fit();
    for (const route of validRoutes) {
      // Map tiles can change brightness under the same route. Both edges stay distinct from each other.
      leaflet.polyline(route.points, { color: "black", weight: 6, interactive: false }).addTo(layer);
      leaflet.polyline(route.points, { color: "white", weight: 4, interactive: false }).addTo(layer);
      const polyline = leaflet
        .polyline(route.points, {
          color: "var(--primary)",
          ...lineStroke(route.line),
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
          icon: markerIcon(leaflet, {
            selected: place.id === activeIdRef.current,
            highlighted: place.id === highlightedIdRef.current,
            text: place.marker,
          }),
          title: place.label,
        })
        .addTo(markerLayer)
        .on("click", () => selectPlaceRef.current(place));
      markers.set(place.id, marker);
    }
    return () => {
      markers.clear();
      layer.remove();
      markerLayer.remove();
      if (markerLayerRef.current === markerLayer) markerLayerRef.current = null;
    };
  }, [contentSignature, mapReady]);
  useEffect(() => {
    const map = mapRef.current;
    const leaflet = leafletRef.current;
    const load = loadHeatLayerRef.current;
    if (!map || !leaflet || !mapReady || !load || heatPointsRef.current.length === 0) return undefined;
    let cancelled = false;
    let layer: (IGeoMapHeatLayer & LeafletLayer) | null = null;
    const pixelsInView = (): HeatPixel[] => {
      const zoomNow = map.getZoom();
      const { min, max } = map.getPixelBounds();
      if (!min || !max) return [];
      const edge = HEAT_LOOK.radius + HEAT_LOOK.blur;
      return heatPointsRef.current.flatMap(([lat, lng, weight]) => {
        const { x, y } = map.project([lat, lng], zoomNow);
        const isInView = x >= min.x - edge && x <= max.x + edge && y >= min.y - edge && y <= max.y + edge;
        return isInView ? [[x, y, weight] satisfies HeatPixel] : [];
      });
    };
    // The layer clusters points into cells half its radius wide; the heaviest one in view sets the color scale.
    const maxInView = (): number =>
      Math.max(Math.sqrt(heaviestCell(pixelsInView(), (HEAT_LOOK.radius + HEAT_LOOK.blur) / 2)) * HEAT_SCALE, 1e-9);
    const rescale = (): void => {
      layer?.setOptions({ max: maxInView() });
    };
    void load().then(({ HeatLayer }) => {
      if (cancelled) return;
      // `maxZoom` 0 keeps the layer from weakening points as the view zooms out; the scale follows the view instead.
      const created = new HeatLayer([...heatPointsRef.current], {
        ...HEAT_LOOK,
        gradient: { ...HEAT_LOOK.gradient },
        max: maxInView(),
        maxZoom: 0,
        pane: HEAT_PANE,
      });
      if (!(created instanceof leaflet.Layer)) return;
      layer = created.addTo(map);
      map.on("moveend", rescale);
    });
    return () => {
      cancelled = true;
      map.off("moveend", rescale);
      layer?.remove();
    };
  }, [heatSignature, mapReady]);
  useEffect(() => {
    const markerLayer = markerLayerRef.current;
    if (!markerLayer) return;
    for (const [id, marker] of markersRef.current) {
      const isShown = !showsHeat || id === activeId || id === highlightedId;
      if (isShown) markerLayer.addLayer(marker);
      else markerLayer.removeLayer(marker);
    }
  }, [showsHeat, activeId, highlightedId, contentSignature, mapReady]);
  const followedRef = useRef({ selectedId, selectionView });
  // Runs after the content effect: a place chosen while the map loads needs the first view to move from.
  useEffect(() => {
    const previous = followedRef.current;
    if (!mapReady || (selectedId === previous.selectedId && selectionView === previous.selectionView)) return;
    followedRef.current = { selectedId, selectionView };
    const map = mapRef.current;
    if (!map) return;
    const place = mapContentRef.current.validPlaces.find((candidate) => candidate.id === selectedId);
    if (!place) {
      if (previous.selectionView === "center" && previous.selectedId) fitRef.current?.();
      return;
    }
    if (selectionView === "center") {
      const zoom = Math.min(map.getMaxZoom(), Math.max(map.getZoom(), DETAIL_ZOOM));
      map.setView([place.lat, place.lng], zoom, { animate: !reducedMotion });
    } else {
      map.panInside([place.lat, place.lng], mapPadding(map, zoomRef.current, controlsRef.current));
    }
  }, [mapReady, selectedId, selectionView, reducedMotion]);
  useEffect(() => {
    const leaflet = leafletRef.current;
    if (!leaflet) return;
    for (const place of mapContentRef.current.validPlaces) {
      const selected = place.id === activeId;
      const highlighted = place.id === highlightedId;
      markersRef.current
        .get(place.id)
        ?.setIcon(markerIcon(leaflet, { selected, highlighted, text: place.marker }))
        // Neighbouring stops can overlap; the one in question goes on top.
        .setZIndexOffset(highlighted ? 2000 : selected ? 1000 : 0);
    }
  }, [activeId, highlightedId, contentSignature, mapReady]);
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
          data-heat={hasHeat ? (showsHeat ? "shown" : "hidden") : undefined}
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
          className={cn("absolute start-2 top-2 z-1000", CONTROL_FRAME)}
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
        <div className="absolute end-2 top-2 z-1000 flex items-start gap-2">
          {resetLabel !== undefined && hasMoved ? (
            <div className={cn("flex", CONTROL_FRAME)}>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  fitRef.current?.();
                  onReset?.();
                  // The button goes away with the view it resets, so focus stays on the map.
                  containerRef.current?.focus({ preventScroll: true });
                }}
              >
                <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
                {resetLabel}
              </Button>
            </div>
          ) : null}
          {controls ? (
            <div ref={controlsRef} className={cn("flex", CONTROL_FRAME)}>
              {controls}
            </div>
          ) : null}
        </div>
      </div>

      {legend && legend.length > 0 ? (
        <ul aria-label="Map legend" data-slot="geo-map-legend" className="flex flex-wrap gap-x-4 gap-y-1">
          {legend.map((entry) => (
            <li key={`${entry.line}-${entry.label}`} className="flex items-center gap-2 text-sm text-muted-foreground">
              <GeoMapLineSample line={entry.line} />
              {entry.label}
            </li>
          ))}
        </ul>
      ) : null}

      {showPlaces &&
        validPlaces.length > 0 &&
        (isFill ? <ScrollArea className="max-h-[40%]">{placeList}</ScrollArea> : placeList)}
    </div>
  );
}
