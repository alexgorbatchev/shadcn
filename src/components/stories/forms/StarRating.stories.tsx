import { useState, type ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, within } from "storybook/test";
import { StarRating } from "../../StarRating";

const meta: Meta<typeof StarRating> = {
  title: "@alexgorbatchev/shadcn/components/forms/StarRating",
  component: StarRating,
  tags: ["autodocs", "test"],
  args: { label: "Track rating", value: 2, onValueChange: fn() },
  render: function Example(args): ReactElement {
    const [value, setValue] = useState(args.value);
    return (
      <StarRating
        {...args}
        value={value}
        onValueChange={(next) => {
          setValue(next);
          args.onValueChange(next);
        }}
      />
    );
  },
};
export default meta;
type Story = StoryObj<typeof StarRating>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "4 stars" }));
    await expect(canvas.getByRole("radio", { name: "4 stars" })).toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(4);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "5 stars" })).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: "Unrated" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(0);
  },
};
export const Compact: Story = {
  args: { density: "compact" },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const star = canvas.getByRole("radio", { name: "4 stars" });
    // Compact rows are a single 16-pixel line, so each star target shrinks from 20 to 16 pixels.
    await expect(star.getBoundingClientRect().height).toBe(16);
    await userEvent.click(star);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(4);
  },
};
export const OutsideTabOrder: Story = {
  args: { focusable: false },
  render: function Example(args): ReactElement {
    const [value, setValue] = useState(args.value);
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button type="button">Before</button>
        <StarRating {...args} value={value} onValueChange={setValue} />
        <button type="button">After</button>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("button", { name: "Before" }).focus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After" })).toHaveFocus();
    for (const radio of canvas.getAllByRole("radio")) await expect(radio).toHaveAttribute("tabindex", "-1");
    // The stars stay a pointer affordance.
    await userEvent.click(canvas.getByRole("radio", { name: "5 stars" }));
    await expect(canvas.getByRole("radio", { name: "5 stars" })).toBeChecked();
  },
};
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(within(canvasElement).getByRole("radio", { name: "4 stars" }));
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};
export const ConfirmOnCommit: Story = {
  args: { commit: "confirm", clearable: false, onReselect: fn() },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("radio", { name: "Unrated" })).toBeNull();
    canvas.getByRole("radio", { name: "2 stars" }).focus();
    // Arrows move a draft without reporting it.
    await userEvent.keyboard("{ArrowLeft}{ArrowRight}{ArrowRight}{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "4 stars" })).toBeChecked();
    await expect(args.onValueChange).not.toHaveBeenCalled();
    // A modified Enter belongs to other shortcuts; Enter alone reports the draft once, and the stars keep focus.
    await userEvent.keyboard("{Shift>}{Enter}{/Shift}");
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(4);
    await expect(canvas.getByRole("radio", { name: "4 stars" })).toHaveFocus();
    // Space confirms too.
    await userEvent.keyboard("{ArrowRight} ");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(5);
    // A click on the current rating reports a reselection instead of a change.
    await userEvent.click(canvas.getByRole("radio", { name: "5 stars" }));
    await expect(args.onReselect).toHaveBeenCalledWith(5);
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);
  },
};
export const ConfirmOnLeave: Story = {
  args: { commit: "confirm", busy: true },
  render: function Example(args): ReactElement {
    const [value, setValue] = useState(args.value);
    return (
      <div className="flex flex-wrap items-center gap-2">
        <StarRating
          {...args}
          value={value}
          onValueChange={(next) => {
            setValue(next);
            args.onValueChange(next);
          }}
        />
        <button type="button">After</button>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radiogroup", { name: "Track rating" })).toHaveAttribute("aria-busy", "true");
    canvas.getByRole("radio", { name: "2 stars" }).focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(args.onValueChange).not.toHaveBeenCalled();
    // Leaving the stars reports the draft once.
    canvas.getByRole("button", { name: "After" }).focus();
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(1);
    await expect(canvas.getByRole("radio", { name: "1 star" })).toBeChecked();
  },
};
export const ConfirmInRow: Story = {
  args: { commit: "confirm", focusable: false, onReselect: fn() },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    for (const radio of canvas.getAllByRole("radio")) await expect(radio).toHaveAttribute("tabindex", "-1");
    // A click confirms at once.
    await userEvent.click(canvas.getByRole("radio", { name: "4 stars" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(4);
    await expect(canvas.getByRole("radio", { name: "4 stars" })).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: "4 stars" }));
    await expect(args.onReselect).toHaveBeenCalledWith(4);
    // Arrows move a draft and focus with it, wrapping past Unrated.
    await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "1 star" })).toHaveFocus();
    await expect(canvas.getByRole("radio", { name: "1 star" })).toBeChecked();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("radio", { name: "Unrated" })).toHaveFocus();
    // Modified arrows and Enter belong to the row.
    await userEvent.keyboard("{Shift>}{ArrowLeft}{Enter}{/Shift}");
    await expect(canvas.getByRole("radio", { name: "Unrated" })).toHaveFocus();
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{ArrowUp}{Enter}");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(5);
    await expect(canvas.getByRole("radio", { name: "5 stars" })).toBeChecked();
    // Other keys pass to the row.
    await userEvent.keyboard("x");
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);
  },
};
export const ConfirmInRowDisabled: Story = {
  args: { commit: "confirm", focusable: false, disabled: true },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radiogroup", { name: "Track rating" })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("radio", { name: "4 stars" }));
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

type StarLook = "lit solid" | "lit outline" | "dim solid" | "dim outline";
/** How each of the five stars is drawn, told apart from the group's own primary and muted colors. */
function starLooks(canvas: ReturnType<typeof within>): StarLook[] {
  const muted = getComputedStyle(canvas.getByRole("radio", { name: "1 star" })).color;
  return ["1 star", "2 stars", "3 stars", "4 stars", "5 stars"].map((name): StarLook => {
    const style = getComputedStyle(canvas.getByRole("radio", { name }).querySelector("svg")!);
    const light = style.color === muted ? "dim" : "lit";
    return `${light} ${style.fill === "none" ? "outline" : "solid"}`;
  });
}
/** Every star up to the pointer lights up; the stars a lower rating would drop stay solid but dim. */
export const HoverPreview: Story = {
  args: { value: 3 },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const saved: StarLook[] = ["lit solid", "lit solid", "lit solid", "dim outline", "dim outline"];
    await userEvent.hover(canvas.getByRole("radio", { name: "5 stars" }));
    await expect(starLooks(canvas)).toEqual(["lit solid", "lit solid", "lit solid", "lit outline", "lit outline"]);
    await userEvent.hover(canvas.getByRole("radio", { name: "1 star" }));
    await expect(starLooks(canvas)).toEqual(["lit solid", "dim solid", "dim solid", "dim outline", "dim outline"]);
    await userEvent.hover(canvas.getByRole("radio", { name: "Unrated" }));
    await expect(starLooks(canvas)).toEqual(["dim solid", "dim solid", "dim solid", "dim outline", "dim outline"]);
    await userEvent.unhover(canvas.getByRole("radio", { name: "Unrated" }));
    await expect(starLooks(canvas)).toEqual(saved);
    await userEvent.pointer({ keys: "[TouchA]", target: canvas.getByRole("radio", { name: "3 stars" }) });
    await expect(starLooks(canvas)).toEqual(saved);
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};
export const HoverPreviewInRow: Story = {
  args: { value: 3, commit: "confirm", focusable: false },
  play: HoverPreview.play,
};

function ratingOpacities(canvas: ReturnType<typeof within>): string[] {
  return ["1 star", "2 stars", "3 stars", "5 stars"].map(
    (name) => getComputedStyle(canvas.getByRole("radio", { name })).opacity,
  );
}
/** The rating cannot change here, but it is content, so its stars keep the contrast an unavailable control loses. */
export const ReadOnly: Story = {
  args: { readOnly: true },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radiogroup", { name: "Track rating" })).toHaveAttribute("aria-readonly", "true");
    await expect(ratingOpacities(canvas)).toEqual(["1", "1", "1", "1"]);
    await expect(canvas.queryByRole("radio", { name: "Unrated" })).toBeNull();
    await userEvent.click(canvas.getByRole("radio", { name: "4 stars" }));
    await expect(canvas.getByRole("radio", { name: "2 stars" })).toBeChecked();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};
export const ReadOnlyOutsideTabOrder: Story = {
  args: { readOnly: true, focusable: false, commit: "confirm" },
  play: ReadOnly.play,
};
