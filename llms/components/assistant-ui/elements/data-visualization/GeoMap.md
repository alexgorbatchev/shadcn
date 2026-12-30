# GeoMap

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/GeoMap
Source: src/components/stories/assistant-ui/elements/data-visualization/GeoMap.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/GeoMap.stories.tsx)

## Public imports

```tsx
import { Button } from "@alexgorbatchev/shadcn";
import { GeoMap, type IGeoMapViewport } from "@alexgorbatchev/shadcn/assistant-ui/geo-map";
```

## Supporting imports

```tsx
import { ExpandIcon, MapPinIcon, RefreshCwIcon, XIcon } from "lucide-react";
import { useEffect, useState, type ComponentProps, type ReactElement } from "react";
```

## React example

```tsx
import { GeoMap } from "@alexgorbatchev/shadcn/assistant-ui/geo-map";

export function Example() {
  return (
    <GeoMap
      places={[]}
      routes={[]}
      tileUrl="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Crect width='256' height='256' fill='lightgray'/%3E%3C/svg%3E"
      attribution="Deterministic map fixture"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  places: readonly IGeoMapPlace[];
  // Provider attribution HTML for the map's attribution control; updating it keeps the map and its view.
  attribution?: string;
  // Geographic radius overlays, in meters; the initial view includes their full bounds.
  circles?: readonly IGeoMapCircle[];
  // Controls in the map's top corner opposite the zoom buttons, such as one that opens a larger map.
  controls?: ReactNode;
  // Places and routes the initial view fits, such as a day's stops without a distant start; everything by default.
  focusIds?: readonly string[];
  // Points drawn as a heat map while the view is zoomed out further than `heatMaxZoom`. Place markers then hide, except
  // the selected and highlighted ones. The hottest spot in view saturates the color scale, and every point stays
  // visible however light it is. Needs `loadHeatLayer`.
  heat?: readonly IGeoMapHeatPoint[];
  // The zoom from which place markers replace the heat map; 13, about a town, by default.
  heatMaxZoom?: number;
  // Map height in pixels, or `fill` to fill the parent's height with the place list scrolling below the map.
  height?: number | "fill";
  // A place to point out without selecting it or moving the map, such as the one hovered in a list.
  highlightedId?: string | null;
  // Says what each kind of line stands for, below the map.
  legend?: readonly IGeoMapLegendEntry[];
  // Loads the heat layer, such as `() => import("leaflet.heat")`; maps without heat do not need the module.
  loadHeatLayer?: (() => Promise<IGeoMapHeatModule>);
  // Runs when that button is pressed.
  onReset?: (() => void);
  onSelect?: ((id: string) => void);
  // Reports the visible bounds after fitting, panning, or zooming, for viewport attribution.
  onViewportChange?: ((viewport: IGeoMapViewport) => void);
  // Names a button, shown once the view has moved, that returns to the initial view, such as "Reset to full route".
  resetLabel?: string;
  routes?: readonly IGeoMapRoute[];
  // The selected place, or `null` for none. Leave it out to let the map keep the selection itself.
  selectedId?: string | null;
  // How the map follows `selectedId`: `visible` moves only when the place is out of view, `center` zooms in on it and
  // returns to the initial view when the selection is cleared.
  selectionView?: "center" | "visible";
  // Show the selectable place list below the map.
  showPlaces?: boolean;
  theme?: "auto" | "dark" | "light";
  // Leaflet URL template such as `/api/tiles/{z}/{x}/{y}`; relative same-origin proxy URLs work.
  tileUrl?: string;
  // - `default`: a framed card that lists each place with its coordinates.
  // - `embedded`: the framed card at its container's width, without coordinates.
  // - `flush`: as `embedded` without the frame, for a map that is part of a panel.
  variant?: "default" | "embedded" | "flush";
}
```

## Default component

```tsx
GeoMap
```

## Default args

```tsx
{
    places: [
        { id: "london", lat: 51.5, lng: -0.12, label: "London", description: "First stop" },
        { id: "paris", lat: 48.85, lng: 2.35, label: "Paris", description: "Second stop" },
    ],
    routes: [
        {
            id: "trip",
            points: [
                [51.5, -0.12],
                [48.85, 2.35],
            ],
        },
    ],
    tileUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Crect width='256' height='256' fill='lightgray'/%3E%3C/svg%3E",
    attribution: "Deterministic map fixture",
    onSelect: fn(),
    onViewportChange: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Selection

```tsx
{}
```

### NumberedMarkers

```tsx
{
    args: {
        variant: "flush",
        showPlaces: false,
        places: [
            { id: "london", lat: 51.5, lng: -0.12, label: "London", marker: "1" },
            { id: "paris", lat: 48.85, lng: 2.35, label: "Paris", marker: "12.3" },
            { id: "reims", lat: 49.26, lng: 4.03, label: "Reims" },
        ],
    }
}
```

### FocusedPlaces

```tsx
{
    args: {
        places: [
            { id: "london", lat: 51.5, lng: -0.12, label: "London", marker: "1" },
            { id: "paris", lat: 48.85, lng: 2.35, label: "Paris", marker: "2" },
            { id: "reims", lat: 49.26, lng: 4.03, label: "Reims", marker: "3" },
        ],
        focusIds: ["paris", "reims"],
    }
}
```

### RouteLabel

```tsx
{
    args: {
        routes: [
            {
                id: "named-trip",
                label: "London to Paris",
                points: [
                    [51.5, -0.12],
                    [48.85, 2.35],
                ],
            },
        ],
    }
}
```

### LineStyles

```tsx
{
    args: {
        places: [
            { id: "start", lat: 51.51, lng: -0.16, label: "Start" },
            { id: "station", lat: 51.51, lng: -0.13, label: "Station" },
            { id: "park", lat: 51.53, lng: -0.13, label: "Park" },
        ],
        routes: [
            {
                id: "drive",
                label: "Drive",
                points: [
                    [51.51, -0.16],
                    [51.51, -0.13],
                ],
            },
            {
                id: "trail",
                label: "Trail",
                line: "dashed",
                points: [
                    [51.53, -0.13],
                    [51.56, -0.13],
                    [51.56, -0.16],
                    [51.53, -0.13],
                ],
            },
            {
                id: "walk",
                label: "Walk",
                line: "dotted",
                points: [
                    [51.51, -0.13],
                    [51.53, -0.13],
                ],
            },
            {
                id: "train",
                label: "Train",
                line: "dash-dot",
                points: [
                    [51.51, -0.16],
                    [51.53, -0.13],
                ],
            },
        ],
        legend: [
            { line: "solid", label: "Drive" },
            { line: "dotted", label: "Walk" },
            { line: "dashed", label: "Trail" },
            { line: "dash-dot", label: "Train" },
        ],
        focusIds: ["park", "trail"],
        showPlaces: false,
        variant: "embedded",
    }
}
```

### InvalidCoordinates

```tsx
{
    args: {
        places: [
            { id: "bad", lat: 91, lng: 0, label: "Invalid" },
            { id: "valid", lat: 0, lng: 0, label: "Origin" },
        ],
    }
}
```

### Empty

```tsx
{
    args: { places: [], routes: [] }
}
```

### FillHeight

```tsx
{
    args: { height: "fill" },
    decorators: [
        (Story) => (<div className="h-[480px] w-full max-w-[520px]" data-scroll="none" data-testid="GeoMapFrame">
        <Story />
      </div>),
    ]
}
```

### FillResizesMap

```tsx
{
    args: { height: "fill", showPlaces: false },
    decorators: [
        (Story) => (<div className="h-[240px] w-[320px] resize overflow-hidden" data-testid="GeoMapFrame">
        <Story />
      </div>),
    ]
}
```

### DynamicAttribution

```tsx
{
    render: (args) => <SwitchingAttributionMap {...args}/>
}
```

### ControlledSelection

```tsx
{
    args: {
        places: [
            { id: "london", lat: 51.5, lng: -0.12, label: "London" },
            { id: "paris", lat: 48.85, lng: 2.35, label: "Paris" },
            { id: "rome", lat: 41.9, lng: 12.5, label: "Rome" },
        ],
        routes: [],
    },
    render: (args) => <ControlledSelectionMap {...args}/>
}
```

### Radius

```tsx
{
    args: {
        places: [{ id: "origin", lat: 51.5, lng: -0.12, label: "Origin" }],
        routes: [],
        showPlaces: false,
        variant: "embedded",
    },
    render: (args) => <ChangingRadiusMap {...args}/>
}
```

### SelectedWhileLoading

```tsx
{
    args: { showPlaces: false, selectionView: "center" },
    render: (args) => <EarlySelectionMap {...args}/>
}
```

### FollowsAndResets

```tsx
{
    args: {
        places: [
            { id: "london", lat: 51.5, lng: -0.12, label: "London", marker: "1" },
            { id: "paris", lat: 48.85, lng: 2.35, label: "Paris", marker: "2" },
        ],
        showPlaces: false,
        variant: "flush",
        selectionView: "center",
        resetLabel: "Reset to full route",
        onReset: resetView,
        onViewportChange: reportView,
        controls: (<Button variant="outline" size="icon" aria-label="Expand map" onClick={expandMap}>
        <ExpandIcon />
      </Button>),
    },
    render: (args) => <LinkedMap {...args}/>
}
```

### ClosesWhileZooming

```tsx
{
    render: (args) => <ClosableMap {...args}/>
}
```

### RefitsOnResize

```tsx
{
    args: { height: "fill", showPlaces: false, resetLabel: "Reset view" },
    decorators: FillResizesMap.decorators
}
```

### Heat

```tsx
{
    args: {
        heat: HEAT_VISITS,
        loadHeatLayer: () => import("leaflet.heat"),
        heatMaxZoom: 8,
        routes: [],
        height: 320,
        variant: "embedded",
    }
}
```

### HeatWithoutLoader

```tsx
{
    args: { heat: HEAT_VISITS, routes: [] }
}
```
