import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  ButtonGroup2
} from "./chunk-qsntnxqv.js";
import {
  ScrollArea2
} from "./chunk-1cfsr3k6.js";
import {
  usePrefersReducedMotion
} from "./chunk-jy57625a.js";
import {
  card,
  field,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/GeoMap.tsx
import { MinusIcon, PlusIcon, RotateCcwIcon } from "lucide-react";

// src/components/assistant-ui/utils/geoMap.ts
var LINE_STROKES = {
  solid: { weight: 2 },
  dashed: { weight: 3, dashArray: "10 6", lineCap: "butt" },
  dotted: { weight: 4, dashArray: "0 8", lineCap: "round" },
  "dash-dot": { weight: 3, dashArray: "10 5 2 5", lineCap: "butt" }
};
function lineStroke(line = "solid") {
  return LINE_STROKES[line];
}
function isCoordinate(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}
function markerIcon(leaflet, { selected, highlighted, text }) {
  const marker = document.createElement("span");
  marker.dataset.slot = "assistant-map-marker";
  marker.dataset.selected = String(selected);
  marker.dataset.highlighted = String(highlighted);
  const isLarge = selected || highlighted;
  const size = isLarge ? 16 : 10;
  let iconSize = [size, size];
  if (text !== undefined) {
    marker.dataset.labelled = "";
    marker.ariaHidden = "true";
    marker.textContent = text;
    const height = isLarge ? 26 : 22;
    iconSize = [Math.max(height, text.length * 8 + 10), height];
  }
  return leaflet.divIcon({
    className: "geo-map-marker",
    html: marker,
    iconSize,
    iconAnchor: [iconSize[0] / 2, iconSize[1] / 2]
  });
}
function heaviestCell(pixels, cellSize) {
  const cells = new Map;
  let heaviest = 0;
  for (const [x, y, weight] of pixels) {
    const key = `${Math.floor(x / cellSize)},${Math.floor(y / cellSize)}`;
    const sum = (cells.get(key) ?? 0) + weight;
    cells.set(key, sum);
    heaviest = Math.max(heaviest, sum);
  }
  return heaviest;
}

// src/components/assistant-ui/elements/GeoMapLineSample.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function GeoMapLineSample({ line }) {
  const { weight, dashArray, lineCap } = lineStroke(line);
  const ends = { x1: 4, x2: 36, y1: 4, y2: 4 };
  return /* @__PURE__ */ jsxs("svg", {
    "aria-hidden": "true",
    "data-line": line,
    viewBox: "0 0 40 8",
    className: "h-2 w-10 shrink-0",
    fill: "none",
    children: [
      /* @__PURE__ */ jsx("line", {
        ...ends,
        stroke: "black",
        strokeWidth: 6,
        strokeLinecap: "round"
      }),
      /* @__PURE__ */ jsx("line", {
        ...ends,
        stroke: "white",
        strokeWidth: 4,
        strokeLinecap: "round"
      }),
      /* @__PURE__ */ jsx("line", {
        ...ends,
        stroke: "var(--primary)",
        strokeWidth: weight,
        strokeDasharray: dashArray,
        strokeLinecap: lineCap
      })
    ]
  });
}

// src/components/assistant-ui/elements/GeoMap.tsx
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var DETAIL_ZOOM = 15;
var HEAT_MAX_ZOOM = 13;
var HEAT_PANE = "geo-map-heat";
var HEAT_LOOK = {
  radius: 18,
  blur: 16,
  minOpacity: 0.35,
  gradient: { 0.2: "#6d28d9", 0.45: "#c026d3", 0.65: "#f43f5e", 0.82: "#fb923c", 1: "#fde047" }
};
var HEAT_SCALE = 2.3;
var CONTROL_FRAME = "rounded-sm ring-1 ring-foreground outline-1 outline-offset-1 outline-background";
var DEFAULT_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
var DEFAULT_ATTRIBUTION = "© OpenStreetMap contributors";
function mapPadding(map, zoom, controls) {
  const edge = 12;
  const attribution = map.attributionControl?.getContainer()?.offsetHeight ?? 0;
  const start = Math.min(map.getSize().x / 3, (zoom?.offsetWidth ?? 0) + 8 + edge);
  const end = controls?.offsetWidth ? Math.min(map.getSize().x / 3, controls.offsetWidth + 8 + edge) : edge;
  const isRtl = getComputedStyle(map.getContainer()).direction === "rtl";
  return {
    paddingTopLeft: [isRtl ? end : start, edge],
    paddingBottomRight: [isRtl ? start : end, attribution + edge]
  };
}
function GeoMap2({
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
}) {
  const viewportCallbackRef = useRef(onViewportChange);
  viewportCallbackRef.current = onViewportChange;
  const containerRef = useRef(null);
  const zoomRef = useRef(null);
  const controlsRef = useRef(null);
  const mapRef = useRef(null);
  const closingRef = useRef(null);
  const fitRef = useRef(null);
  const fittedViewRef = useRef(null);
  const hasMovedRef = useRef(false);
  const [hasMoved, setHasMoved] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const leafletRef = useRef(null);
  const markersRef = useRef(new Map);
  const markerLayerRef = useRef(null);
  const [zoom, setZoom] = useState(null);
  const heatPoints = useMemo(() => heat?.filter((point) => isCoordinate(point.lat, point.lng) && (point.weight ?? 1) > 0).map((point) => [point.lat, point.lng, point.weight ?? 1]) ?? [], [heat]);
  const heatSignature = JSON.stringify(heatPoints);
  const heatPointsRef = useRef(heatPoints);
  heatPointsRef.current = heatPoints;
  const loadHeatLayerRef = useRef(loadHeatLayer);
  loadHeatLayerRef.current = loadHeatLayer;
  const hasHeat = heatPoints.length > 0 && loadHeatLayer !== undefined;
  const showsHeat = hasHeat && zoom !== null && zoom < heatMaxZoom;
  const [mapReady, setMapReady] = useState(false);
  const [zoomLimits, setZoomLimits] = useState({ canZoomIn: true, canZoomOut: true });
  const mapContent = useMemo(() => {
    const validPlaces = places.filter((place) => isCoordinate(place.lat, place.lng));
    const routePoints = [];
    const validRoutes = routes?.map((route) => {
      const points = route.points.filter(([lat, lng]) => isCoordinate(lat, lng)).map(([lat, lng]) => [lat, lng]);
      routePoints.push(...points);
      return { ...route, points };
    }).filter((route) => route.points.length > 1) ?? [];
    const focusPoints = [
      ...validPlaces.filter((place) => focusIds?.includes(place.id)).map((place) => [place.lat, place.lng]),
      ...validRoutes.filter((route) => focusIds?.includes(route.id)).flatMap((route) => route.points)
    ];
    return {
      signature: JSON.stringify([
        places.map((place) => [place.id, place.lat, place.lng, place.label, place.description, place.marker]),
        routes?.map((route) => [route.id, route.points, route.label, route.line]) ?? [],
        circles?.map((circle) => [circle.id, circle.lat, circle.lng, circle.radiusMeters, circle.label]) ?? [],
        focusIds ?? []
      ]),
      focusPoints,
      validCircles: circles?.filter((circle) => isCoordinate(circle.lat, circle.lng) && Number.isFinite(circle.radiusMeters) && circle.radiusMeters > 0) ?? [],
      validPlaces,
      routePoints,
      validRoutes
    };
  }, [places, routes, circles, focusIds]);
  const { signature: contentSignature, validPlaces } = mapContent;
  const mapContentRef = useRef(mapContent);
  mapContentRef.current = mapContent;
  const resolvedTileUrl = tileUrl ?? DEFAULT_TILE_URL;
  const resolvedAttribution = attribution ?? DEFAULT_ATTRIBUTION;
  const [uncontrolledSelectedId, setUncontrolledSelectedId] = useState(() => validPlaces[0]?.id);
  const ownSelectedId = validPlaces.some((place) => place.id === uncontrolledSelectedId) ? uncontrolledSelectedId : validPlaces[0]?.id;
  const activeId = selectedId === undefined ? ownSelectedId : selectedId;
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;
  const highlightedIdRef = useRef(highlightedId);
  highlightedIdRef.current = highlightedId;
  const selectPlace = useCallback((place) => {
    if (selectedId === undefined)
      setUncontrolledSelectedId(place.id);
    onSelect?.(place.id);
    const map = mapRef.current;
    map?.panInside([place.lat, place.lng], mapPadding(map, zoomRef.current, controlsRef.current));
  }, [onSelect, selectedId]);
  const selectPlaceRef = useRef(selectPlace);
  selectPlaceRef.current = selectPlace;
  useEffect(() => {
    const container = containerRef.current;
    if (!container)
      return;
    let cancelled = false;
    let map = null;
    let resizeObserver = null;
    let isZooming = false;
    setMapReady(false);
    (async () => {
      const leaflet = await import("leaflet");
      await closingRef.current;
      if (cancelled)
        return;
      leafletRef.current = leaflet;
      map = leaflet.map(container, { keyboard: true, zoomControl: false });
      mapRef.current = map;
      const observedMap = map;
      map.on("zoomstart", () => {
        isZooming = true;
      });
      map.on("zoomend", () => {
        isZooming = false;
        if (cancelled)
          return;
        const zoom = observedMap.getZoom();
        setZoom(zoom);
        setZoomLimits({ canZoomIn: zoom < observedMap.getMaxZoom(), canZoomOut: zoom > observedMap.getMinZoom() });
      });
      map.on("moveend", () => {
        if (cancelled)
          return;
        const fitted = fittedViewRef.current;
        if (fitted) {
          const zoom = observedMap.getZoom();
          const offset = observedMap.project(observedMap.getCenter(), zoom).distanceTo(observedMap.project(fitted.center, zoom));
          hasMovedRef.current = zoom !== fitted.zoom || offset > 2;
          setHasMoved(hasMovedRef.current);
        }
        const bounds = observedMap.getBounds();
        viewportCallbackRef.current?.({
          zoom: observedMap.getZoom(),
          north: bounds.getNorth(),
          south: bounds.getSouth(),
          east: bounds.getEast(),
          west: bounds.getWest()
        });
      });
      leaflet.tileLayer(resolvedTileUrl).addTo(map);
      const heatPane = map.createPane(HEAT_PANE);
      heatPane.style.zIndex = "450";
      heatPane.style.pointerEvents = "none";
      const resizedMap = map;
      resizeObserver = new ResizeObserver(() => {
        const shouldFit = !hasMovedRef.current;
        resizedMap.invalidateSize();
        if (shouldFit)
          fitRef.current?.();
      });
      resizeObserver.observe(container);
      setMapReady(true);
    })();
    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      if (mapRef.current === map)
        mapRef.current = null;
      fitRef.current = null;
      fittedViewRef.current = null;
      const closing = map;
      if (closing && isZooming) {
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
    if (!mapReady || !control)
      return;
    control.addAttribution(resolvedAttribution);
    return () => {
      control.removeAttribution(resolvedAttribution);
    };
  }, [mapReady, resolvedAttribution]);
  useEffect(() => {
    const leaflet = leafletRef.current;
    const map = mapRef.current;
    if (!leaflet || !map || !mapReady)
      return;
    const { focusPoints, routePoints, validPlaces, validRoutes, validCircles } = mapContentRef.current;
    const markers = markersRef.current;
    const layer = leaflet.layerGroup().addTo(map);
    const markerLayer = leaflet.layerGroup().addTo(map);
    markerLayerRef.current = markerLayer;
    const points = [
      ...validPlaces.map((place) => [place.lat, place.lng]),
      ...routePoints
    ];
    const firstCircle = validCircles[0];
    if (firstCircle)
      map.setView([firstCircle.lat, firstCircle.lng], 13, { animate: false });
    for (const circle of validCircles) {
      const overlay = leaflet.circle([circle.lat, circle.lng], {
        radius: circle.radiusMeters,
        color: "var(--primary)",
        fillColor: "var(--primary)",
        fillOpacity: 0.12,
        weight: 2
      }).addTo(layer);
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
    const fit = () => {
      const size = map.getSize();
      if (size.x === 0 || size.y === 0) {
        map.setView(first ?? [0, 0], first ? 13 : 2, { animate: false });
      } else if (viewPoints.length > 1) {
        map.fitBounds(leaflet.latLngBounds(viewPoints), {
          ...mapPadding(map, zoomRef.current, controlsRef.current),
          animate: false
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
      leaflet.polyline(route.points, { color: "black", weight: 6, interactive: false }).addTo(layer);
      leaflet.polyline(route.points, { color: "white", weight: 4, interactive: false }).addTo(layer);
      const polyline = leaflet.polyline(route.points, {
        color: "var(--primary)",
        ...lineStroke(route.line)
      }).addTo(layer);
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
      const marker = leaflet.marker([place.lat, place.lng], {
        icon: markerIcon(leaflet, {
          selected: place.id === activeIdRef.current,
          highlighted: place.id === highlightedIdRef.current,
          text: place.marker
        }),
        title: place.label
      }).addTo(markerLayer).on("click", () => selectPlaceRef.current(place));
      markers.set(place.id, marker);
    }
    return () => {
      markers.clear();
      layer.remove();
      markerLayer.remove();
      if (markerLayerRef.current === markerLayer)
        markerLayerRef.current = null;
    };
  }, [contentSignature, mapReady]);
  useEffect(() => {
    const map = mapRef.current;
    const leaflet = leafletRef.current;
    const load = loadHeatLayerRef.current;
    if (!map || !leaflet || !mapReady || !load || heatPointsRef.current.length === 0)
      return;
    let cancelled = false;
    let layer = null;
    const pixelsInView = () => {
      const zoomNow = map.getZoom();
      const { min, max } = map.getPixelBounds();
      if (!min || !max)
        return [];
      const edge = HEAT_LOOK.radius + HEAT_LOOK.blur;
      return heatPointsRef.current.flatMap(([lat, lng, weight]) => {
        const { x, y } = map.project([lat, lng], zoomNow);
        const isInView = x >= min.x - edge && x <= max.x + edge && y >= min.y - edge && y <= max.y + edge;
        return isInView ? [[x, y, weight]] : [];
      });
    };
    const maxInView = () => Math.max(Math.sqrt(heaviestCell(pixelsInView(), (HEAT_LOOK.radius + HEAT_LOOK.blur) / 2)) * HEAT_SCALE, 1e-9);
    const rescale = () => {
      layer?.setOptions({ max: maxInView() });
    };
    load().then(({ HeatLayer }) => {
      if (cancelled)
        return;
      const created = new HeatLayer([...heatPointsRef.current], {
        ...HEAT_LOOK,
        gradient: { ...HEAT_LOOK.gradient },
        max: maxInView(),
        maxZoom: 0,
        pane: HEAT_PANE
      });
      if (!(created instanceof leaflet.Layer))
        return;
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
    if (!markerLayer)
      return;
    for (const [id, marker] of markersRef.current) {
      const isShown = !showsHeat || id === activeId || id === highlightedId;
      if (isShown)
        markerLayer.addLayer(marker);
      else
        markerLayer.removeLayer(marker);
    }
  }, [showsHeat, activeId, highlightedId, contentSignature, mapReady]);
  const followedRef = useRef({ selectedId, selectionView });
  useEffect(() => {
    const previous = followedRef.current;
    if (!mapReady || selectedId === previous.selectedId && selectionView === previous.selectionView)
      return;
    followedRef.current = { selectedId, selectionView };
    const map = mapRef.current;
    if (!map)
      return;
    const place = mapContentRef.current.validPlaces.find((candidate) => candidate.id === selectedId);
    if (!place) {
      if (previous.selectionView === "center" && previous.selectedId)
        fitRef.current?.();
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
    if (!leaflet)
      return;
    for (const place of mapContentRef.current.validPlaces) {
      const selected = place.id === activeId;
      const highlighted = place.id === highlightedId;
      markersRef.current.get(place.id)?.setIcon(markerIcon(leaflet, { selected, highlighted, text: place.marker })).setZIndexOffset(highlighted ? 2000 : selected ? 1000 : 0);
    }
  }, [activeId, highlightedId, contentSignature, mapReady]);
  const isFill = height === "fill";
  const placeList = /* @__PURE__ */ jsx2("ol", {
    className: cn2("flex flex-col gap-0.5", isFill && "p-0.5 pe-3"),
    children: validPlaces.map((place) => {
      const selected = place.id === activeId;
      return /* @__PURE__ */ jsx2("li", {
        children: /* @__PURE__ */ jsx2(Button2, {
          variant: "ghost",
          align: "start",
          size: "content",
          fullWidth: true,
          className: cn2("scroll-m-0.5", selected && "bg-secondary"),
          type: "button",
          "aria-current": selected || undefined,
          onClick: () => selectPlace(place),
          children: /* @__PURE__ */ jsxs2("span", {
            className: "flex w-full min-w-0 items-baseline gap-2",
            children: [
              selected && /* @__PURE__ */ jsx2("span", {
                "aria-hidden": "true",
                "data-slot": "geo-map-selection",
                className: "absolute inset-y-1 start-0.5 w-0.5 bg-foreground"
              }),
              /* @__PURE__ */ jsxs2("span", {
                className: "min-w-0 flex-1",
                children: [
                  /* @__PURE__ */ jsx2("span", {
                    className: "block text-base leading-5 break-words text-foreground",
                    children: place.label
                  }),
                  place.description ? /* @__PURE__ */ jsx2("span", {
                    className: "block text-sm leading-4 font-normal break-words text-muted-foreground",
                    children: place.description
                  }) : null
                ]
              }),
              variant === "default" ? /* @__PURE__ */ jsxs2("span", {
                "data-slot": "geo-map-coordinates",
                className: cn2(mono, "shrink-0 font-normal text-muted-foreground tabular-nums"),
                children: [
                  place.lat.toFixed(4),
                  ", ",
                  place.lng.toFixed(4)
                ]
              }) : null
            ]
          })
        })
      }, place.id);
    })
  });
  return /* @__PURE__ */ jsxs2("div", {
    "data-testid": "GeoMap",
    "data-slot": "geo-map",
    "data-height": isFill ? "fill" : undefined,
    className: cn2(variant === "flush" ? "flex w-full flex-col" : card, "gap-2 overflow-hidden", isFill ? "h-full min-h-0" : variant === "default" && "max-w-sm"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs2("div", {
        className: cn2("relative isolate flex", isFill && "min-h-40 flex-1"),
        children: [
          /* @__PURE__ */ jsx2("div", {
            "data-slot": "assistant-map",
            "data-native-tiles": tileUrl === undefined || undefined,
            "data-heat": hasHeat ? showsHeat ? "shown" : "hidden" : undefined,
            ref: containerRef,
            role: "region",
            "aria-label": `Map of ${validPlaces.length} ${validPlaces.length === 1 ? "place" : "places"}`,
            "aria-busy": !mapReady || undefined,
            style: isFill ? undefined : { height },
            "data-theme": theme,
            className: cn2(field, "relative min-w-0 flex-1 overflow-hidden rounded-md"),
            children: !mapReady ? /* @__PURE__ */ jsx2("span", {
              className: "text-muted-foreground absolute inset-0 flex items-center justify-center text-sm",
              children: "Loading map"
            }) : null
          }),
          /* @__PURE__ */ jsxs2(ButtonGroup2, {
            ref: zoomRef,
            orientation: "vertical",
            className: cn2("absolute start-2 top-2 z-1000", CONTROL_FRAME),
            "aria-label": "Zoom",
            children: [
              /* @__PURE__ */ jsx2(Button2, {
                type: "button",
                variant: "outline",
                size: "icon",
                "aria-label": "Zoom in",
                focusableWhenDisabled: true,
                disabled: !mapReady || !zoomLimits.canZoomIn,
                onClick: () => mapRef.current?.zoomIn(),
                children: /* @__PURE__ */ jsx2(PlusIcon, {
                  "aria-hidden": "true"
                })
              }),
              /* @__PURE__ */ jsx2(Button2, {
                type: "button",
                variant: "outline",
                size: "icon",
                "aria-label": "Zoom out",
                focusableWhenDisabled: true,
                disabled: !mapReady || !zoomLimits.canZoomOut,
                onClick: () => mapRef.current?.zoomOut(),
                children: /* @__PURE__ */ jsx2(MinusIcon, {
                  "aria-hidden": "true"
                })
              })
            ]
          }),
          /* @__PURE__ */ jsxs2("div", {
            className: "absolute end-2 top-2 z-1000 flex items-start gap-2",
            children: [
              resetLabel !== undefined && hasMoved ? /* @__PURE__ */ jsx2("div", {
                className: cn2("flex", CONTROL_FRAME),
                children: /* @__PURE__ */ jsxs2(Button2, {
                  type: "button",
                  variant: "outline",
                  onClick: () => {
                    fitRef.current?.();
                    onReset?.();
                    containerRef.current?.focus({ preventScroll: true });
                  },
                  children: [
                    /* @__PURE__ */ jsx2(RotateCcwIcon, {
                      "aria-hidden": "true",
                      "data-icon": "inline-start"
                    }),
                    resetLabel
                  ]
                })
              }) : null,
              controls ? /* @__PURE__ */ jsx2("div", {
                ref: controlsRef,
                className: cn2("flex", CONTROL_FRAME),
                children: controls
              }) : null
            ]
          })
        ]
      }),
      legend && legend.length > 0 ? /* @__PURE__ */ jsx2("ul", {
        "aria-label": "Map legend",
        "data-slot": "geo-map-legend",
        className: "flex flex-wrap gap-x-4 gap-y-1",
        children: legend.map((entry) => /* @__PURE__ */ jsxs2("li", {
          className: "flex items-center gap-2 text-sm text-muted-foreground",
          children: [
            /* @__PURE__ */ jsx2(GeoMapLineSample, {
              line: entry.line
            }),
            entry.label
          ]
        }, `${entry.line}-${entry.label}`))
      }) : null,
      showPlaces && validPlaces.length > 0 && (isFill ? /* @__PURE__ */ jsx2(ScrollArea2, {
        className: "max-h-[40%]",
        children: placeList
      }) : placeList)
    ]
  });
}

export { GeoMap2 };
