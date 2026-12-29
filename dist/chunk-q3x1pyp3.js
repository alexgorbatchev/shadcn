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
  card,
  field,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/GeoMap.tsx
import { MinusIcon, PlusIcon } from "lucide-react";

// src/components/assistant-ui/utils/geoMap.ts
function isCoordinate(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}
function markerIcon(leaflet, selected, text) {
  const marker = document.createElement("span");
  marker.dataset.slot = "assistant-map-marker";
  marker.dataset.selected = String(selected);
  const size = selected ? 16 : 10;
  let iconSize = [size, size];
  if (text !== undefined) {
    marker.dataset.labelled = "";
    marker.ariaHidden = "true";
    marker.textContent = text;
    const height = selected ? 26 : 22;
    iconSize = [Math.max(height, text.length * 8 + 10), height];
  }
  return leaflet.divIcon({
    className: "geo-map-marker",
    html: marker,
    iconSize,
    iconAnchor: [iconSize[0] / 2, iconSize[1] / 2]
  });
}

// src/components/assistant-ui/elements/GeoMap.tsx
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var DEFAULT_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
var DEFAULT_ATTRIBUTION = "© OpenStreetMap contributors";
function mapPadding(map, zoom) {
  const edge = 12;
  const attribution = map.attributionControl?.getContainer()?.offsetHeight ?? 0;
  const side = Math.min(map.getSize().x / 3, (zoom?.offsetWidth ?? 0) + 8 + edge);
  const isRtl = getComputedStyle(map.getContainer()).direction === "rtl";
  return {
    paddingTopLeft: [isRtl ? edge : side, edge],
    paddingBottomRight: [isRtl ? side : edge, attribution + edge]
  };
}
function GeoMap2({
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
}) {
  const viewportCallbackRef = useRef(onViewportChange);
  viewportCallbackRef.current = onViewportChange;
  const containerRef = useRef(null);
  const zoomRef = useRef(null);
  const mapRef = useRef(null);
  const leafletRef = useRef(null);
  const markersRef = useRef(new Map);
  const [mapReady, setMapReady] = useState(false);
  const [zoomLimits, setZoomLimits] = useState({ canZoomIn: true, canZoomOut: true });
  const mapContent = useMemo(() => {
    const validPlaces = places.filter((place) => isCoordinate(place.lat, place.lng));
    const focusPoints = validPlaces.filter((place) => focusIds?.includes(place.id)).map((place) => [place.lat, place.lng]);
    const routePoints = [];
    const validRoutes = routes?.map((route) => {
      const points = route.points.filter(([lat, lng]) => isCoordinate(lat, lng)).map(([lat, lng]) => [lat, lng]);
      routePoints.push(...points);
      return { ...route, points };
    }).filter((route) => route.points.length > 1) ?? [];
    return {
      signature: JSON.stringify([
        places.map((place) => [place.id, place.lat, place.lng, place.label, place.description, place.marker]),
        routes?.map((route) => [route.id, route.points, route.label]) ?? [],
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
  const activeId = selectedId ?? (validPlaces.some((place) => place.id === uncontrolledSelectedId) ? uncontrolledSelectedId : validPlaces[0]?.id);
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;
  const selectPlace = useCallback((place) => {
    if (selectedId === undefined)
      setUncontrolledSelectedId(place.id);
    onSelect?.(place.id);
    const map = mapRef.current;
    map?.panInside([place.lat, place.lng], mapPadding(map, zoomRef.current));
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
    setMapReady(false);
    (async () => {
      const leaflet = await import("leaflet");
      if (cancelled)
        return;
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
          west: bounds.getWest()
        });
      });
      leaflet.tileLayer(resolvedTileUrl).addTo(map);
      const resizedMap = map;
      resizeObserver = new ResizeObserver(() => resizedMap.invalidateSize());
      resizeObserver.observe(container);
      setMapReady(true);
    })();
    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      if (mapRef.current === map)
        mapRef.current = null;
      map?.remove();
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
  const pannedSelectionRef = useRef(selectedId);
  useEffect(() => {
    if (!mapReady || selectedId === pannedSelectionRef.current)
      return;
    pannedSelectionRef.current = selectedId;
    const place = mapContentRef.current.validPlaces.find((candidate) => candidate.id === selectedId);
    const map = mapRef.current;
    if (place && map)
      map.panInside([place.lat, place.lng], mapPadding(map, zoomRef.current));
  }, [mapReady, selectedId]);
  useEffect(() => {
    const leaflet = leafletRef.current;
    const map = mapRef.current;
    if (!leaflet || !map || !mapReady)
      return;
    const { focusPoints, routePoints, validPlaces, validRoutes, validCircles } = mapContentRef.current;
    const markers = markersRef.current;
    const layer = leaflet.layerGroup().addTo(map);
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
    if (viewPoints.length === 1 && first) {
      map.setView(first, 13, { animate: false });
    } else if (viewPoints.length > 1) {
      map.fitBounds(leaflet.latLngBounds(viewPoints), { ...mapPadding(map, zoomRef.current), animate: false });
    } else {
      map.setView([0, 0], 2, { animate: false });
    }
    for (const route of validRoutes) {
      leaflet.polyline(route.points, { color: "black", weight: 6, interactive: false }).addTo(layer);
      leaflet.polyline(route.points, { color: "white", weight: 4, interactive: false }).addTo(layer);
      const polyline = leaflet.polyline(route.points, {
        color: "var(--primary)",
        weight: 2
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
        icon: markerIcon(leaflet, place.id === activeIdRef.current, place.marker),
        title: place.label
      }).addTo(layer).on("click", () => selectPlaceRef.current(place));
      markers.set(place.id, marker);
    }
    return () => {
      markers.clear();
      layer.remove();
    };
  }, [contentSignature, mapReady]);
  useEffect(() => {
    const leaflet = leafletRef.current;
    if (!leaflet)
      return;
    for (const place of mapContentRef.current.validPlaces) {
      markersRef.current.get(place.id)?.setIcon(markerIcon(leaflet, place.id === activeId, place.marker));
    }
  }, [activeId, contentSignature]);
  const isFill = height === "fill";
  const placeList = /* @__PURE__ */ jsx("ol", {
    className: cn2("flex flex-col gap-0.5", isFill && "p-0.5 pe-3"),
    children: validPlaces.map((place) => {
      const selected = place.id === activeId;
      return /* @__PURE__ */ jsx("li", {
        children: /* @__PURE__ */ jsx(Button2, {
          variant: "ghost",
          align: "start",
          size: "content",
          fullWidth: true,
          className: cn2("scroll-m-0.5", selected && "bg-secondary"),
          type: "button",
          "aria-current": selected || undefined,
          onClick: () => selectPlace(place),
          children: /* @__PURE__ */ jsxs("span", {
            className: "flex w-full min-w-0 items-baseline gap-2",
            children: [
              selected && /* @__PURE__ */ jsx("span", {
                "aria-hidden": "true",
                "data-slot": "geo-map-selection",
                className: "absolute inset-y-1 start-0.5 w-0.5 bg-foreground"
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "min-w-0 flex-1",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "block text-base leading-5 break-words text-foreground",
                    children: place.label
                  }),
                  place.description ? /* @__PURE__ */ jsx("span", {
                    className: "block text-sm leading-4 font-normal break-words text-muted-foreground",
                    children: place.description
                  }) : null
                ]
              }),
              variant === "default" ? /* @__PURE__ */ jsxs("span", {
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
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "GeoMap",
    "data-slot": "geo-map",
    "data-height": isFill ? "fill" : undefined,
    className: cn2(variant === "flush" ? "flex w-full flex-col" : card, "gap-2 overflow-hidden", isFill ? "h-full min-h-0" : variant === "default" && "max-w-sm"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: cn2("relative isolate flex", isFill && "min-h-40 flex-1"),
        children: [
          /* @__PURE__ */ jsx("div", {
            "data-slot": "assistant-map",
            "data-native-tiles": tileUrl === undefined || undefined,
            ref: containerRef,
            role: "region",
            "aria-label": `Map of ${validPlaces.length} ${validPlaces.length === 1 ? "place" : "places"}`,
            "aria-busy": !mapReady || undefined,
            style: isFill ? undefined : { height },
            "data-theme": theme,
            className: cn2(field, "relative min-w-0 flex-1 overflow-hidden rounded-md"),
            children: !mapReady ? /* @__PURE__ */ jsx("span", {
              className: "text-muted-foreground absolute inset-0 flex items-center justify-center text-sm",
              children: "Loading map"
            }) : null
          }),
          /* @__PURE__ */ jsxs(ButtonGroup2, {
            ref: zoomRef,
            orientation: "vertical",
            className: "absolute start-2 top-2 z-1000 rounded-sm ring-1 ring-foreground outline-1 outline-offset-1 outline-background",
            "aria-label": "Zoom",
            children: [
              /* @__PURE__ */ jsx(Button2, {
                type: "button",
                variant: "outline",
                size: "icon",
                "aria-label": "Zoom in",
                focusableWhenDisabled: true,
                disabled: !mapReady || !zoomLimits.canZoomIn,
                onClick: () => mapRef.current?.zoomIn(),
                children: /* @__PURE__ */ jsx(PlusIcon, {
                  "aria-hidden": "true"
                })
              }),
              /* @__PURE__ */ jsx(Button2, {
                type: "button",
                variant: "outline",
                size: "icon",
                "aria-label": "Zoom out",
                focusableWhenDisabled: true,
                disabled: !mapReady || !zoomLimits.canZoomOut,
                onClick: () => mapRef.current?.zoomOut(),
                children: /* @__PURE__ */ jsx(MinusIcon, {
                  "aria-hidden": "true"
                })
              })
            ]
          })
        ]
      }),
      showPlaces && validPlaces.length > 0 && (isFill ? /* @__PURE__ */ jsx(ScrollArea2, {
        className: "max-h-[40%]",
        children: placeList
      }) : placeList)
    ]
  });
}

export { GeoMap2 };
