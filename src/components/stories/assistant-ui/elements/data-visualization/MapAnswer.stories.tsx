import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";
import { MapAnswer } from "../../../../assistant-ui/elements/MapAnswer.js";
import { expectInside, expectSameStart } from "../geometry.js";
const meta: Meta<typeof MapAnswer> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/MapAnswer",
  component: MapAnswer,
  tags: ["autodocs", "test"],
  args: {
    pins: [
      { id: "first", label: "Station", detail: "Start", x: 20, y: 30 },
      { id: "last", label: "Office", detail: "Destination", x: 80, y: 70 },
    ],
    activeId: "first",
    route: true,
    onSelect: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof MapAnswer>;
export const SelectPin: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Station" })).toHaveAttribute("aria-current", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Office" }));
    await expect(args.onSelect).toHaveBeenCalledWith("last");
    await userEvent.click(canvas.getByRole("button", { name: "Office Destination" }));
    await expect(args.onSelect).toHaveBeenCalledTimes(2);
    await expectSameStart(canvas.getByText("Station"), canvas.getByText("Office"));
    await expectInside(canvas.getByText("Office"), canvas.getByRole("button", { name: "Office Destination" }));
  },
};
export const ReadOnly: Story = {
  args: { onSelect: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await expect(canvas.getByRole("img", { name: "Office" })).toBeVisible();
    await expect(canvas.getByText("Destination")).toBeVisible();
    // Pins and the route share percentage coordinates, so a pin's centre lies on the route's end.
    const pin = canvas.getByRole("img", { name: "Station" }).getBoundingClientRect();
    const map = canvasElement.querySelector("svg")!.getBoundingClientRect();
    await expect(Math.abs(pin.left + pin.width / 2 - (map.left + map.width * 0.2))).toBeLessThanOrEqual(1);
    await expect(Math.abs(pin.top + pin.height / 2 - (map.top + map.height * 0.3))).toBeLessThanOrEqual(1);
  },
};
export const Empty: Story = {
  args: { pins: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
    const root = canvas.getByTestId("MapAnswer");
    // The map is all there is, so nothing is left below it but the frame's own border.
    const map = root.querySelector("svg")!.getBoundingClientRect();
    await expect(root.getBoundingClientRect().bottom - map.bottom).toBeLessThanOrEqual(1.5);
  },
};
