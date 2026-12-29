import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ExpandIcon, MapPinIcon, RefreshCwIcon, XIcon } from "lucide-react";
import { useState, type ComponentProps, type ReactElement } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../../../Button.js";
import { GeoMap } from "../../../../assistant-ui/elements/GeoMap.js";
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
    const first = map.getByRole("button", { name: "London" });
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
    await expectInside(map.getByRole("button", { name: "Paris" }), region);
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
