import type { Meta, StoryObj } from "@storybook/react";
import { ExpandIcon, MapPinIcon, RefreshCwIcon, XIcon } from "lucide-react";
import { useEffect, useState, type ComponentProps, type ReactElement } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../../../Button.js";
import { GeoMap, type IGeoMapViewport } from "../../../../assistant-ui/elements/GeoMap.js";
import { expectInside } from "../geometry.js";

type GeoMapHarnessProps = ComponentProps<typeof GeoMap>;

function SwitchingAttributionMap(props: GeoMapHarnessProps): ReactElement {
  const [attribution, setAttribution] = useState("Map data © Provider A");
  return (
    <div className="grid gap-3">
      <Button variant="outline" className="justify-self-start" onClick={() => setAttribution("Map data © Provider B")}>
        <RefreshCwIcon aria-hidden="true" data-icon="inline-start" />
        Change viewport attribution
      </Button>
      <GeoMap {...props} attribution={attribution} />
    </div>
  );
}

function ControlledSelectionMap(props: GeoMapHarnessProps): ReactElement {
  const [selectedId, setSelectedId] = useState("london");
  return (
    <div className="grid gap-3">
      <Button variant="outline" className="justify-self-start" onClick={() => setSelectedId("paris")}>
        <MapPinIcon data-icon="inline-start" />
        Select Paris externally
      </Button>
      <GeoMap {...props} selectedId={selectedId} onSelect={setSelectedId} />
    </div>
  );
}

function EarlySelectionMap(props: GeoMapHarnessProps): ReactElement {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // The map library is still loading at this point.
  useEffect(() => setSelectedId("paris"), []);
  return <GeoMap {...props} selectedId={selectedId} />;
}

/** The first map on a page also loads the map library, which can take seconds on a busy machine. */
const MAP_LOAD = { timeout: 10_000 };
// Leaflet starts zooming on the next frame and reports the viewport after the transition.
const MAP_ZOOM = { timeout: 5_000 };
async function waitForMap(canvasElement: HTMLElement, name = "Map of 2 places"): Promise<HTMLElement> {
  const region = within(canvasElement).getByRole("region", { name });
  await waitFor(() => expect(region).not.toHaveAttribute("aria-busy", "true"), MAP_LOAD);
  return region;
}
const meta: Meta<typeof GeoMap> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/GeoMap",
  component: GeoMap,
  tags: ["autodocs", "test"],
  args: {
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
    tileUrl:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Crect width='256' height='256' fill='lightgray'/%3E%3C/svg%3E",
    attribution: "Deterministic map fixture",
    onSelect: fn(),
    onViewportChange: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof GeoMap>;
export const Selection: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole("region", { name: "Map of 2 places" });
    await waitFor(() => expect(region).not.toHaveAttribute("aria-busy", "true"), MAP_LOAD);
    await userEvent.click(canvas.getByRole("button", { name: /Paris Second stop/ }));
    await expect(args.onSelect).toHaveBeenLastCalledWith("paris");
    await expect(canvas.getByRole("button", { name: /Paris Second stop/ })).toHaveAttribute("aria-current", "true");
    const paris = canvas.getByRole("button", { name: /Paris Second stop/ });
    await expectInside(within(paris).getByText("Paris"), paris);
    await expectInside(within(paris).getByText("Second stop"), paris);
    await userEvent.click(canvas.getByTitle("London"));
    await expect(args.onSelect).toHaveBeenLastCalledWith("london");
    await expect(canvas.getByRole("button", { name: /London First stop/ })).toHaveAttribute("aria-current", "true");
  },
};
/** Short text on the markers ties each one to the matching entry of a list elsewhere on the page. */
export const NumberedMarkers: Story = {
  args: {
    variant: "flush",
    showPlaces: false,
    places: [
      { id: "london", lat: 51.5, lng: -0.12, label: "London", marker: "1" },
      { id: "paris", lat: 48.85, lng: 2.35, label: "Paris", marker: "12.3" },
      { id: "reims", lat: 49.26, lng: 4.03, label: "Reims" },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const region = await waitForMap(canvasElement, "Map of 3 places");
    const map = within(region);
    const first = await map.findByRole("button", { name: "London" }, MAP_LOAD);
    await expect(first).toHaveTextContent("1");
    const wide = map.getByRole("button", { name: "Paris" });
    await expectInside(map.getByText("12.3"), wide);
    await expect(wide.getBoundingClientRect().width).toBeGreaterThan(wide.getBoundingClientRect().height);
    await expect(map.getByRole("button", { name: "Reims" })).toHaveTextContent("");
    await userEvent.click(wide);
    await expect(args.onSelect).toHaveBeenLastCalledWith("paris");
    await expect(map.getByText("12.3")).toHaveAttribute("data-selected", "true");
    // Without a frame the map reaches the edges of its container.
    const root = within(canvasElement).getByTestId("GeoMap").getBoundingClientRect();
    await expect(Math.abs(region.getBoundingClientRect().left - root.left)).toBeLessThanOrEqual(0.5);
  },
};
/** `focusIds` frames the places that matter, so a distant start does not squeeze them together. */
export const FocusedPlaces: Story = {
  args: {
    places: [
      { id: "london", lat: 51.5, lng: -0.12, label: "London", marker: "1" },
      { id: "paris", lat: 48.85, lng: 2.35, label: "Paris", marker: "2" },
      { id: "reims", lat: 49.26, lng: 4.03, label: "Reims", marker: "3" },
    ],
    focusIds: ["paris", "reims"],
  },
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement, "Map of 3 places");
    const map = within(region);
    await expectInside(await map.findByRole("button", { name: "Paris" }, MAP_LOAD), region);
    await expectInside(map.getByRole("button", { name: "Reims" }), region);
    // The start stays on the map, out of view until the reader zooms out.
    const start = map.getByRole("button", { name: "London" }).getBoundingClientRect();
    await expect(start.right).toBeLessThan(region.getBoundingClientRect().left);
  },
};
export const RouteLabel: Story = {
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
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitForMap(canvasElement);
    const route = await canvas.findByRole("graphics-symbol", { name: "London to Paris" });
    route.focus();
    await expect(await canvas.findByText("London to Paris")).toBeVisible();
    await userEvent.tab();
    await waitFor(() => expect(canvas.queryByText("London to Paris")).not.toBeInTheDocument());
  },
};
/** Line styles tell kinds of routes apart without color, and the legend names them. */
export const LineStyles: Story = {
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
  },
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement, "Map of 3 places");
    const map = within(region);
    const dashes = (name: string): string | null =>
      map.getByRole("graphics-symbol", { name }).getAttribute("stroke-dasharray");
    await map.findByRole("graphics-symbol", { name: "Train" });
    await expect(dashes("Drive")).toBeNull();
    // Four kinds of line, four patterns.
    await expect(new Set(["Drive", "Walk", "Trail", "Train"].map(dashes)).size).toBe(4);
    const legend = within(within(canvasElement).getByRole("list", { name: "Map legend" }));
    await expect(legend.getAllByRole("listitem").map((entry) => entry.textContent)).toEqual([
      "Drive",
      "Walk",
      "Trail",
      "Train",
    ]);
    // The view fits the whole trail, not only the place it starts from.
    await expectInside(map.getByRole("graphics-symbol", { name: "Trail" }), region);
  },
};
export const InvalidCoordinates: Story = {
  args: {
    places: [
      { id: "bad", lat: 91, lng: 0, label: "Invalid" },
      { id: "valid", lat: 0, lng: 0, label: "Origin" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = await waitForMap(canvasElement, "Map of 1 place");
    await expect(await within(region).findByRole("button", { name: "Origin" })).toBeVisible();
    await expect(canvas.queryByText("Invalid")).not.toBeInTheDocument();
    const list = within(canvas.getByRole("list"));
    await expect(list.getByRole("button", { name: "Origin 0.0000, 0.0000" })).toHaveAttribute("aria-current", "true");
  },
};
export const Empty: Story = {
  args: { places: [], routes: [] },
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole("region", { name: "Map of 0 places" });
    await waitFor(() => expect(region).not.toHaveAttribute("aria-busy", "true"), MAP_LOAD);
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Zoom in" })).toBeVisible();
    // Without a list below it, the map keeps the same distance from the frame on every side.
    const root = canvas.getByTestId("GeoMap").getBoundingClientRect();
    const map = region.getBoundingClientRect();
    await expect(Math.abs(map.top - root.top - (root.bottom - map.bottom))).toBeLessThanOrEqual(0.5);
    await expect(Math.abs(map.top - root.top - (map.left - root.left))).toBeLessThanOrEqual(0.5);
  },
};

export const FillHeight: Story = {
  args: { height: "fill" },
  decorators: [
    (Story) => (
      <div className="h-[480px] w-full max-w-[520px]" data-scroll="none" data-testid="GeoMapFrame">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement);
    const canvas = within(canvasElement);
    const map = canvas.getByTestId("GeoMap");
    const root = map.getBoundingClientRect();
    await expect(root.height).toBeCloseTo(480, 0);
    await expect(root.width).toBeCloseTo(canvas.getByTestId("GeoMapFrame").getBoundingClientRect().width, 0);
    await expect(region.getBoundingClientRect().height).toBeGreaterThan(300);
    const paris = canvas.getByRole("button", { name: /Paris Second stop/ });
    await expect(paris.getBoundingClientRect().bottom).toBeLessThanOrEqual(root.bottom);

    const frame = canvas.getByTestId("GeoMapFrame");
    frame.style.height = "272px";
    frame.style.maxWidth = "342px";
    const viewport = map.querySelector("[data-slot=scroll-area-viewport]")!;
    await waitFor(() => expect(map.getBoundingClientRect().height).toBeCloseTo(272, 0));
    await expect(viewport.getBoundingClientRect().bottom).toBeLessThan(map.getBoundingClientRect().bottom);
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
    paris.focus();
    await waitFor(() => expectInside(paris, viewport));
    const bounds = viewport.getBoundingClientRect();
    const row = paris.getBoundingClientRect();
    await expect(row.left - bounds.left).toBeGreaterThanOrEqual(1);
    await expect(bounds.right - row.right).toBeGreaterThanOrEqual(11);
    await expect(bounds.bottom - row.bottom).toBeGreaterThanOrEqual(1);
    await userEvent.keyboard("{Enter}");
    await expect(paris).toHaveAttribute("aria-current", "true");
    await expect(paris.querySelector("[data-slot=geo-map-selection]")).toBeVisible();
  },
};

export const FillResizesMap: Story = {
  args: { height: "fill", showPlaces: false },
  decorators: [
    (Story) => (
      <div className="h-[240px] w-[320px] resize overflow-hidden" data-testid="GeoMapFrame">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement);
    await expect(within(canvasElement).queryByRole("list")).not.toBeInTheDocument();
    await expect(await within(region).findByRole("button", { name: "London" })).toBeVisible();
    const frame = within(canvasElement).getByTestId("GeoMapFrame");
    frame.style.height = "420px";
    frame.style.width = "560px";
    await waitFor(() => expect(region.getBoundingClientRect().height).toBeGreaterThan(380));
    const tilePane = region.querySelector<HTMLElement>(".leaflet-tile-pane")!;
    const tiles = (): HTMLElement[] => [...tilePane.querySelectorAll<HTMLElement>("img.leaflet-tile")];
    await waitFor(() => {
      const regionBounds = region.getBoundingClientRect();
      const covered = tiles().some((tile) => tile.getBoundingClientRect().bottom >= regionBounds.bottom - 1);
      expect(covered).toBe(true);
    });
  },
};

export const DynamicAttribution: Story = {
  render: (args) => <SwitchingAttributionMap {...args} />,
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement);
    const control = region.querySelector(".leaflet-control-attribution")!;
    await waitFor(() => expect(control).toHaveTextContent("Map data © Provider A"));
    const mapPane = region.querySelector(".leaflet-map-pane");
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Change viewport attribution" }));
    await waitFor(() => expect(control).toHaveTextContent("Map data © Provider B"));
    await expect(control).not.toHaveTextContent("Provider A");
    await expect(region.querySelector(".leaflet-map-pane")).toBe(mapPane);
    await expect(region).not.toHaveAttribute("aria-busy");
  },
};

export const ControlledSelection: Story = {
  args: {
    places: [
      { id: "london", lat: 51.5, lng: -0.12, label: "London" },
      { id: "paris", lat: 48.85, lng: 2.35, label: "Paris" },
      { id: "rome", lat: 41.9, lng: 12.5, label: "Rome" },
    ],
    routes: [],
  },
  render: (args) => <ControlledSelectionMap {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = await waitForMap(canvasElement, "Map of 3 places");
    const mapPane = region.querySelector<HTMLElement>(".leaflet-map-pane")!;
    const initialTransform = mapPane.style.transform;
    const list = within(canvasElement.querySelector("ol")!);
    await expect(list.getByRole("button", { name: /^London/ })).toHaveAttribute("aria-current", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Select Paris externally" }));
    await expect(list.getByRole("button", { name: /^Paris/ })).toHaveAttribute("aria-current", "true");
    await expect(mapPane.style.transform).toBe(initialTransform);
    const credit = region.querySelector(".leaflet-control-attribution")!;
    await expect(credit).toHaveTextContent("Deterministic map fixture");
    const attribution = credit.getBoundingClientRect();
    const zoom = canvas.getByRole("button", { name: "Zoom in" }).getBoundingClientRect();
    for (const name of ["London", "Paris", "Rome"]) {
      const marker = canvas.getByTitle(name);
      await expectInside(marker, region);
      const bounds = marker.getBoundingClientRect();
      await expect(bounds.bottom).toBeLessThanOrEqual(attribution.top);
      await expect(bounds.left).toBeGreaterThanOrEqual(zoom.right);
    }
    await userEvent.click(canvas.getByTitle("Rome"));
    await expect(list.getByRole("button", { name: /^Rome/ })).toHaveAttribute("aria-current", "true");
  },
};

function ChangingRadiusMap(props: GeoMapHarnessProps): ReactElement {
  const [radiusMeters, setRadiusMeters] = useState(1200);
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setRadiusMeters(4800)}>
          <ExpandIcon data-icon="inline-start" />
          Expand radius
        </Button>
        <Button variant="outline" onClick={() => setRadiusMeters(0)}>
          <XIcon data-icon="inline-start" />
          Clear radius
        </Button>
      </div>
      <GeoMap
        {...props}
        circles={[{ id: "area", lat: 51.5, lng: -0.12, radiusMeters, label: `${radiusMeters} meter radius` }]}
      />
    </div>
  );
}

export const Radius: Story = {
  args: {
    places: [{ id: "origin", lat: 51.5, lng: -0.12, label: "Origin" }],
    routes: [],
    showPlaces: false,
    variant: "embedded",
  },
  render: (args) => <ChangingRadiusMap {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const region = await waitForMap(canvasElement, "Map of 1 place");
    await waitFor(() => expect(args.onViewportChange).toHaveBeenCalledWith(expect.objectContaining({ zoom: 13 })));
    const circle = await canvas.findByRole("graphics-symbol", { name: "1200 meter radius" });
    await waitFor(() => {
      const mapBounds = region.getBoundingClientRect();
      const circleBounds = circle.getBoundingClientRect();
      expect(circleBounds.width).toBeGreaterThan(20);
      expect(circleBounds.left).toBeGreaterThan(mapBounds.left);
      expect(circleBounds.right).toBeLessThan(mapBounds.right);
      expect(circleBounds.top).toBeGreaterThan(mapBounds.top);
      expect(circleBounds.bottom).toBeLessThan(mapBounds.bottom);
    });
    await userEvent.click(canvas.getByRole("button", { name: "Zoom in" }));
    await waitFor(
      () => expect(args.onViewportChange).toHaveBeenLastCalledWith(expect.objectContaining({ zoom: 14 })),
      MAP_ZOOM,
    );
    await userEvent.click(canvas.getByRole("button", { name: "Zoom out" }));
    await waitFor(
      () => expect(args.onViewportChange).toHaveBeenLastCalledWith(expect.objectContaining({ zoom: 13 })),
      MAP_ZOOM,
    );
    circle.focus();
    await expect(await canvas.findByText("1200 meter radius")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Expand radius" }));
    await expect(await canvas.findByRole("graphics-symbol", { name: "4800 meter radius" })).toBeVisible();
    await expect(canvas.queryByRole("graphics-symbol", { name: "1200 meter radius" })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Clear radius" }));
    await waitFor(() => expect(canvas.queryByRole("graphics-symbol")).not.toBeInTheDocument());
    await expect(canvas.getByTitle("Origin")).toBeVisible();
  },
};

type Followed = "london" | "paris" | null;

function LinkedMap(props: GeoMapHarnessProps): ReactElement {
  const [selectedId, setSelectedId] = useState<Followed>(null);
  const [highlightedId, setHighlightedId] = useState<Followed>(null);
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setSelectedId("london")}>
          <MapPinIcon data-icon="inline-start" />
          Pin London
        </Button>
        <Button variant="outline" onClick={() => setSelectedId(null)}>
          <XIcon data-icon="inline-start" />
          Unpin
        </Button>
        <Button variant="outline" onClick={() => setHighlightedId("paris")}>
          <MapPinIcon data-icon="inline-start" />
          Point out Paris
        </Button>
      </div>
      <GeoMap {...props} selectedId={selectedId} highlightedId={highlightedId} />
    </div>
  );
}

const resetView = fn();
const reportView = fn<(viewport: IGeoMapViewport) => void>();
const expandMap = fn();

/** A place chosen before the map has loaded is the one it opens on. */
export const SelectedWhileLoading: Story = {
  args: { showPlaces: false, selectionView: "center" },
  render: (args) => <EarlySelectionMap {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = await waitForMap(canvasElement);
    await waitFor(() => {
      const map = region.getBoundingClientRect();
      const paris = canvas.getByTitle("Paris").getBoundingClientRect();
      expect(Math.abs(paris.left + paris.width / 2 - (map.left + map.width / 2))).toBeLessThan(3);
    }, MAP_ZOOM);
  },
};

/** A map tied to a list elsewhere: it zooms in on the chosen place, and a button brings the first view back. */
export const FollowsAndResets: Story = {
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
    controls: (
      <Button variant="outline" size="icon" aria-label="Expand map" onClick={expandMap}>
        <ExpandIcon />
      </Button>
    ),
  },
  render: (args) => <LinkedMap {...args} />,
  play: async ({ canvasElement }) => {
    resetView.mockClear();
    const canvas = within(canvasElement);
    const region = await waitForMap(canvasElement);
    const lastZoom = (): number | undefined => reportView.mock.lastCall?.[0].zoom;
    await waitFor(() => expect(lastZoom()).toBeDefined());
    const fitted = lastZoom();
    const reset = (): HTMLElement | null => canvas.queryByRole("button", { name: "Reset to full route" });
    await expect(reset()).not.toBeInTheDocument();
    // Nothing starts out selected, and the markers stay clear of the corner control.
    await expect(canvas.getByText("1")).toHaveAttribute("data-selected", "false");
    const expand = canvas.getByRole("button", { name: "Expand map" });
    await expect(canvas.getByTitle("Paris").getBoundingClientRect().right).toBeLessThanOrEqual(
      expand.getBoundingClientRect().left,
    );

    // Pointing a place out marks it without moving the map.
    await userEvent.click(canvas.getByRole("button", { name: "Point out Paris" }));
    await expect(canvas.getByText("2")).toHaveAttribute("data-highlighted", "true");
    await expect(canvas.getByText("2")).toHaveAttribute("data-selected", "false");
    await expect(reset()).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "Pin London" }));
    await waitFor(() => expect(lastZoom()).toBe(15), MAP_ZOOM);
    await expect(canvas.getByText("1")).toHaveAttribute("data-selected", "true");
    await waitFor(() => {
      const map = region.getBoundingClientRect();
      const london = canvas.getByTitle("London").getBoundingClientRect();
      expect(Math.abs(london.left + london.width / 2 - (map.left + map.width / 2))).toBeLessThan(3);
    }, MAP_ZOOM);
    const back = await canvas.findByRole("button", { name: "Reset to full route" });
    await userEvent.click(back);
    await expect(resetView).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(lastZoom()).toBe(fitted), MAP_ZOOM);
    await waitFor(() => expect(reset()).not.toBeInTheDocument());
    await expect(region).toHaveFocus();

    // Clearing the selection brings the full view back as well.
    await userEvent.click(canvas.getByRole("button", { name: "Unpin" }));
    await userEvent.click(canvas.getByRole("button", { name: "Pin London" }));
    await waitFor(() => expect(lastZoom()).toBe(15), MAP_ZOOM);
    await userEvent.click(canvas.getByRole("button", { name: "Unpin" }));
    await waitFor(() => expect(lastZoom()).toBe(fitted), MAP_ZOOM);
    await expect(canvas.getByText("1")).toHaveAttribute("data-selected", "false");

    await userEvent.click(canvas.getByRole("button", { name: "Zoom in" }));
    await expect(await canvas.findByRole("button", { name: "Reset to full route" }, MAP_ZOOM)).toBeVisible();
    await userEvent.click(expand);
    await expect(expandMap).toHaveBeenCalled();
  },
};

function ClosableMap(props: GeoMapHarnessProps): ReactElement {
  const [isOpen, setOpen] = useState(true);
  return (
    <div className="grid gap-3">
      <Button variant="outline" onClick={() => setOpen(!isOpen)}>
        <XIcon data-icon="inline-start" />
        Toggle map
      </Button>
      {isOpen ? <GeoMap {...props} /> : null}
    </div>
  );
}

/** Closing the map while it zooms ends the zoom quietly. */
export const ClosesWhileZooming: Story = {
  render: (args) => <ClosableMap {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = await waitForMap(canvasElement);
    const onError = fn();
    window.addEventListener("error", onError);
    try {
      const pane = region.querySelector(".leaflet-map-pane")!;
      canvas.getByRole("button", { name: "Zoom in" }).click();
      await waitFor(() => expect(pane).toHaveClass("leaflet-zoom-anim"), { interval: 5 });
      canvas.getByRole("button", { name: "Toggle map" }).click();
      await waitFor(() => expect(canvas.queryByTestId("GeoMap")).not.toBeInTheDocument());
      // Leaflet's own zoom timer runs for a quarter of a second.
      await waitFor(() => expect(region.querySelector(".leaflet-map-pane")).toBeNull(), MAP_ZOOM);
      await userEvent.click(canvas.getByRole("button", { name: "Toggle map" }));
      await waitForMap(canvasElement);
      await expect(onError).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener("error", onError);
    }
  },
};

/** A view nobody moved keeps fitting its places as the map changes size. */
export const RefitsOnResize: Story = {
  args: { height: "fill", showPlaces: false, resetLabel: "Reset view" },
  decorators: FillResizesMap.decorators,
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement);
    const canvas = within(canvasElement);
    await canvas.findByTitle("Paris", {}, MAP_LOAD);
    await canvas.findByTitle("London", {}, MAP_LOAD);
    const spread = (): number =>
      canvas.getByTitle("Paris").getBoundingClientRect().left -
      canvas.getByTitle("London").getBoundingClientRect().left;
    const before = spread();
    const frame = canvas.getByTestId("GeoMapFrame");
    frame.style.height = "720px";
    frame.style.width = "1100px";
    await waitFor(() => expect(spread()).toBeGreaterThan(before * 1.5), MAP_ZOOM);
    await expectInside(canvas.getByTitle("Paris"), region);
    await expect(canvas.queryByRole("button", { name: "Reset view" })).not.toBeInTheDocument();
  },
};

// Visits clustered around each city: many around London, a few around Paris.
const HEAT_VISITS = [
  ...Array.from({ length: 24 }, (_, index) => ({
    lat: 51.5 + Math.sin(index) * 0.04,
    lng: -0.12 + Math.cos(index * 1.3) * 0.06,
  })),
  ...Array.from({ length: 4 }, (_, index) => ({ lat: 48.85 + index * 0.01, lng: 2.35 - index * 0.01, weight: 2 })),
];

/** Zoomed out, a heat map shows where places cluster; zooming in to `heatMaxZoom` brings the markers back. */
export const Heat: Story = {
  args: {
    heat: HEAT_VISITS,
    loadHeatLayer: () => import("leaflet.heat"),
    heatMaxZoom: 8,
    routes: [],
    height: 320,
    variant: "embedded",
  },
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement);
    const canvas = within(canvasElement);
    await waitFor(() => expect(region.querySelector("canvas.leaflet-heatmap-layer")).not.toBeNull(), MAP_LOAD);
    await expect(region).toHaveAttribute("data-heat", "shown");
    // The selected place keeps its marker over the heat; the others hide.
    await expect(canvas.getByTitle("London")).toBeVisible();
    await expect(canvas.queryByTitle("Paris")).not.toBeInTheDocument();
    const zoomIn = canvas.getByRole("button", { name: "Zoom in" });
    await waitFor(async () => {
      if (region.getAttribute("data-heat") === "shown") await userEvent.click(zoomIn);
      await expect(region).toHaveAttribute("data-heat", "hidden");
    }, MAP_ZOOM);
    await expect(await canvas.findByTitle("Paris")).toBeInTheDocument();
    // Zooming in above can click again while the map still animates, so one step back out may not be enough.
    const zoomOut = canvas.getByRole("button", { name: "Zoom out" });
    await waitFor(async () => {
      if (region.getAttribute("data-heat") === "hidden") await userEvent.click(zoomOut);
      await expect(region).toHaveAttribute("data-heat", "shown");
    }, MAP_ZOOM);
    await waitFor(() => expect(canvas.queryByTitle("Paris")).not.toBeInTheDocument());
  },
};

/** Heat points without a loader draw nothing, and the markers stay. */
export const HeatWithoutLoader: Story = {
  args: { heat: HEAT_VISITS, routes: [] },
  play: async ({ canvasElement }) => {
    const region = await waitForMap(canvasElement);
    await expect(region).not.toHaveAttribute("data-heat");
    await expect(within(canvasElement).getByTitle("Paris")).toBeInTheDocument();
  },
};
