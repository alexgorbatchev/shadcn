import { useState, type ComponentProps, type ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, waitFor, within } from "storybook/test";
import { Toolbar } from "../../Toolbar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../Select";
import { ToolbarToggleChip, type ToggleChipPressed } from "../../ToolbarToggleChip";
import { focusIndicatorContrasts, minimumBoundaryContrast } from "../../../../.storybook/controlBoundary";

const meta: Meta<typeof ToolbarToggleChip> = {
  title: "@alexgorbatchev/shadcn/components/actions/ToolbarToggleChip",
  component: ToolbarToggleChip,
  tags: ["autodocs", "test"],
  args: { children: "Dark", pressed: "mixed", detail: "2 of 3", shortcut: "k", onPressedChange: fn() },
  render: function Example(args): ReactElement {
    const [pressed, setPressed] = useState<ToggleChipPressed>(args.pressed);
    return (
      <Toolbar aria-label="Tags" className="flex-wrap">
        <ToolbarToggleChip
          {...args}
          pressed={pressed}
          onPressedChange={(next) => {
            setPressed(next);
            args.onPressedChange(next);
          }}
        />
        <ToolbarToggleChip pressed={false} onPressedChange={fn()} shortcut="b">
          Bright
        </ToolbarToggleChip>
      </Toolbar>
    );
  },
};
export default meta;
type Story = StoryObj<typeof ToolbarToggleChip>;

async function expectNarrowToolbarFits(toolbar: HTMLElement, controls: HTMLElement[]): Promise<void> {
  const density = toolbar.getAttribute("data-density");
  const width = toolbar.style.width;
  toolbar.dataset.density = "touch";
  toolbar.style.width = "272px";
  try {
    const bounds = toolbar.getBoundingClientRect();
    for (const control of controls) {
      const box = control.getBoundingClientRect();
      await expect(box.right).toBeLessThanOrEqual(bounds.right);
      await expect(box.bottom).toBeLessThanOrEqual(bounds.bottom);
    }
  } finally {
    toolbar.style.width = width;
    if (density === null) delete toolbar.dataset.density;
    else toolbar.dataset.density = density;
  }
}

export const Mixed: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole("button", { name: "Dark · 2 of 3" });
    const bright = canvas.getByRole("button", { name: "Bright" });
    await expect(chip).toHaveAttribute("aria-pressed", "mixed");
    await expect(chip).toHaveAttribute("aria-keyshortcuts", "K");
    await expectNarrowToolbarFits(canvas.getByRole("toolbar", { name: "Tags" }), [chip, bright]);
    // Activating a mixed chip presses it for every target.
    await userEvent.click(chip);
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(true);
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    chip.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(false);
    await userEvent.keyboard("{ArrowRight}");
    await expect(bright).toHaveFocus();
  },
};
export const KeepsFocusAndSpace: Story = {
  args: { pressed: false, detail: undefined, focusOnPointer: false, spaceActivates: false },
  render: function Example(args): ReactElement {
    const onSpace = args.onPressedChange;
    return (
      <div
        onKeyDown={(event) => {
          // The application's own Space, which the chip leaves unprevented.
          if (event.key === " " && !event.defaultPrevented) onSpace(false);
        }}
      >
        <button type="button">Outside</button>
        <Toolbar aria-label="Tags">
          <ToolbarToggleChip {...args} onPressedChange={args.onPressedChange} />
        </Toolbar>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const outside = canvas.getByRole("button", { name: "Outside" });
    outside.focus();
    // A pointer press acts without taking focus from what had it.
    await userEvent.click(canvas.getByRole("button", { name: "Dark" }));
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(true);
    await expect(outside).toHaveFocus();
    // Space reaches the surrounding application instead of toggling the chip.
    canvas.getByRole("button", { name: "Dark" }).focus();
    await expect(canvas.getByRole("button", { name: "Dark" })).toHaveAttribute("data-space-activates", "false");
    await userEvent.keyboard(" ");
    await expect(args.onPressedChange).toHaveBeenLastCalledWith(false);
    await expect(args.onPressedChange).toHaveBeenCalledTimes(2);
  },
};
export const Swatches: Story = {
  render: function Example(): ReactElement {
    const [color, setColor] = useState<string | null>(null);
    const choices = [
      { name: "Red", swatch: "#e5484d", key: "1" },
      { name: "Orange", swatch: "#f76b15", key: "2" },
    ];
    return (
      <Toolbar aria-label="Color">
        {choices.map((choice) => (
          <ToolbarToggleChip
            key={choice.name}
            swatch={choice.swatch}
            shortcut={choice.key}
            hideLabel
            pressed={color === choice.name}
            onPressedChange={(next) => setColor(next ? choice.name : null)}
          >
            {choice.name}
          </ToolbarToggleChip>
        ))}
      </Toolbar>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    // Nothing is preselected.
    await expect(canvas.getByRole("button", { name: "Red" })).toHaveAttribute("aria-pressed", "false");
    await expect(canvas.getByRole("button", { name: "Orange" })).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(canvas.getByRole("button", { name: "Orange" }));
    await expect(canvas.getByRole("button", { name: "Orange" })).toHaveAttribute("aria-pressed", "true");
  },
};
export const DisabledWithReason: Story = {
  args: { pressed: false, detail: undefined, disabledReason: "One track at a time for now" },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole("button", { name: "Dark" });
    const restingBorder = getComputedStyle(chip).borderTopColor;
    await userEvent.tab();
    await expect(chip).toHaveFocus();
    await waitFor(() => {
      const contrasts = focusIndicatorContrasts(chip);
      expect(contrasts.at(-1) ?? 0).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    });
    await expect(getComputedStyle(chip).borderTopColor).toBe(restingBorder);
    await expect(getComputedStyle(chip).borderTopStyle).toBe("dashed");
    await expect(chip).toHaveAccessibleDescription("One track at a time for now");
    await userEvent.keyboard("{Enter}");
    await userEvent.click(chip);
    await expect(args.onPressedChange).not.toHaveBeenCalled();
  },
};

/** A pressed chip carries a check, so on and off differ by more than color; a mixed or unpressed one has none. */
export const PressedCheck: Story = {
  args: { pressed: false, detail: undefined },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole("button", { name: "Dark" });
    await expect(chip.querySelector("[data-slot='toolbar-toggle-chip-check']")).toBeNull();
    await expect(chip.querySelector("[data-slot='toolbar-toggle-chip-indicator']")).toBeInTheDocument();
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(chip.querySelector("[data-slot='toolbar-toggle-chip-check']")).toBeInTheDocument();
    await expect(chip.querySelector("[data-slot='toolbar-toggle-chip-indicator']")).toBeNull();
    await expect(
      canvas.getByRole("button", { name: "Bright" }).querySelector("[data-slot='toolbar-toggle-chip-check']"),
    ).toBeNull();
  },
};

const SORT_ORDERS = [
  { value: "page", label: "Page order" },
  { value: "newest", label: "Newest first" },
];
/** A toggle chip carries a state indicator in both states, which sets it apart from a Select beside it. */
export const BesideSelect: Story = {
  render: function Example(): ReactElement {
    const [onlyNew, setOnlyNew] = useState(true);
    const [onlyMine, setOnlyMine] = useState(false);
    const [order, setOrder] = useState("page");
    return (
      <Toolbar aria-label="Filter and sort" className="flex-wrap">
        <ToolbarToggleChip pressed={onlyNew} onPressedChange={setOnlyNew}>
          New
        </ToolbarToggleChip>
        <ToolbarToggleChip pressed={onlyMine} onPressedChange={setOnlyMine}>
          Mine
        </ToolbarToggleChip>
        <Select items={SORT_ORDERS} value={order} onValueChange={(next) => next && setOrder(next)}>
          <SelectTrigger size="sm" aria-label="Sort order">
            <SelectValue />
          </SelectTrigger>
          <SelectContent size="sm">
            {SORT_ORDERS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Toolbar>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const mine = canvas.getByRole("button", { name: "Mine" });
    const select = canvas.getByRole("combobox", { name: "Sort order" });
    await expectNarrowToolbarFits(canvas.getByRole("toolbar", { name: "Filter and sort" }), [
      canvas.getByRole("button", { name: "New" }),
      mine,
      select,
    ]);
    // An unpressed chip keeps the corners of the controls beside it and shows an off-state indicator.
    await expect(getComputedStyle(mine).borderTopLeftRadius).toBe(getComputedStyle(select).borderTopLeftRadius);
    await expect(mine.querySelector("[data-slot='toolbar-toggle-chip-indicator']")).toBeInTheDocument();
    await userEvent.click(mine);
    await expect(mine).toHaveAttribute("aria-pressed", "true");
    await expect(mine.querySelector("[data-slot='toolbar-toggle-chip-check']")).toBeInTheDocument();
  },
};

/**
 * A swatch chip tells pressed from unpressed by more than colour (WCAG 1.4.1): pressed and mixed swatches carry a check
 * or a minus over the colour, drawn with a halo so it reads on any swatch, and the chip keeps its size.
 */
export const SwatchStates: Story = {
  render: function Example(): ReactElement {
    return (
      <Toolbar aria-label="Colors">
        <ControlledChip label="Red" swatch="#e5484d" hideLabel />
        <ControlledChip label="Yellow" swatch="#ffe629" hideLabel />
        <ControlledChip label="Navy" swatch="#1b2a4a" />
      </Toolbar>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    for (const name of ["Red", "Yellow", "Navy"]) {
      const chip = canvas.getByRole("button", { name });
      const swatch = chip.querySelector<HTMLElement>("[data-slot='toolbar-toggle-chip-swatch']");
      if (!swatch) throw new Error(`${name} has no swatch`);
      const size = (): string => `${chip.getBoundingClientRect().width}x${chip.getBoundingClientRect().height}`;
      const marks = (): string[] =>
        ["check", "mixed"].filter((mark) => swatch.querySelector(`[data-slot='toolbar-toggle-chip-${mark}']`));
      const mixedSize = size();
      await expect(chip).toHaveAttribute("aria-pressed", "mixed");
      await expect(marks()).toEqual(["mixed"]);
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute("aria-pressed", "true");
      await expect(marks()).toEqual(["check"]);
      await expect(size()).toBe(mixedSize);
      // The check centres on the whole swatch, its border included.
      const check = swatch.querySelector("[data-slot='toolbar-toggle-chip-check'] svg");
      if (!check) throw new Error(`${name} has no check`);
      const [checkBox, swatchBox] = [check.getBoundingClientRect(), swatch.getBoundingClientRect()];
      await expect(Math.abs(checkBox.left + checkBox.width / 2 - (swatchBox.left + swatchBox.width / 2))).toBeLessThan(
        0.5,
      );
      await expect(Math.abs(middle(check) - middle(swatch))).toBeLessThan(0.5);
      // Beside a visible label, the swatch centres on the label's capitals, as the state indicator does.
      if (name === "Navy") {
        await expect(Math.abs(middle(swatch) - capCentre(within(chip).getByText(name)))).toBeLessThanOrEqual(0.5);
      }
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute("aria-pressed", "false");
      await expect(marks()).toEqual([]);
      await expect(size()).toBe(mixedSize);
    }
  },
};

/** The vertical centre of `element`'s capital letters: its baseline, read from a zero-height probe, less half the cap height. */
function capCentre(element: HTMLElement): number {
  const probe = document.createElement("span");
  probe.style.cssText = "display: inline-block; width: 0; height: 0";
  element.append(probe);
  const baseline = probe.getBoundingClientRect().bottom;
  probe.remove();
  const style = getComputedStyle(element);
  const context = document.createElement("canvas").getContext("2d");
  if (!context) throw new Error("No 2D canvas");
  context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  return baseline - context.measureText("H").actualBoundingBoxAscent / 2;
}

function middle(element: Element): number {
  const box = element.getBoundingClientRect();
  return box.top + box.height / 2;
}

const alignedChips = (
  <div className="flex flex-col items-start gap-4">
    <Toolbar aria-label="Comfortable filters" density="comfortable">
      <ControlledChip label="Earliest" />
    </Toolbar>
    <Toolbar aria-label="Compact filters" density="compact">
      <ControlledChip label="Latest" />
    </Toolbar>
  </div>
);

const playIndicatorOnCaps: Story["play"] = async ({ canvasElement, userEvent }) => {
  const canvas = within(canvasElement);
  for (const name of ["Earliest", "Latest"]) {
    const chip = canvas.getByRole("button", { name });
    const label = within(chip).getByText(name);
    // Mixed, pressed, then unpressed: each indicator centres on the label's capitals.
    for (let step = 0; step < 3; step += 1) {
      const indicator = chip.querySelector("[data-slot='toolbar-toggle-chip-state']");
      if (!indicator) throw new Error(`${name} has no state indicator`);
      await expect(Math.abs(middle(indicator) - capCentre(label))).toBeLessThanOrEqual(0.5);
      await userEvent.click(chip);
    }
  }
};

/** The state indicator centres on the label's capital letters, not on the chip's box, in both densities. */
export const IndicatorOnCaps: Story = {
  render: () => alignedChips,
  play: playIndicatorOnCaps,
};

/** The same in the Neutral preset, whose sans-serif text sits differently in its line. */
export const IndicatorOnCapsNeutral: Story = {
  globals: { preset: "shadcn" },
  render: () => alignedChips,
  play: playIndicatorOnCaps,
};

function ControlledChip({
  label,
  ...props
}: Omit<ComponentProps<typeof ToolbarToggleChip>, "pressed" | "onPressedChange" | "children"> & {
  label: string;
}): ReactElement {
  const [pressed, setPressed] = useState<ToggleChipPressed>("mixed");
  return (
    <ToolbarToggleChip {...props} pressed={pressed} onPressedChange={setPressed}>
      {label}
    </ToolbarToggleChip>
  );
}

/** Mixed, pressed and unpressed share one indicator box, so the label and the chip's width hold still in every density. */
export const StableAcrossStates: Story = {
  render: function Example(): ReactElement {
    return (
      <div className="flex flex-col items-start gap-4">
        <Toolbar aria-label="Comfortable filters" density="comfortable">
          <ControlledChip label="Earliest" />
          <ControlledChip label="Red" swatch="#d94f4f" hideLabel />
        </Toolbar>
        <Toolbar aria-label="Compact filters" density="compact">
          <ControlledChip label="Latest" />
        </Toolbar>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    for (const name of ["Earliest", "Latest", "Red"]) {
      const chip = canvas.getByRole("button", { name });
      const label = within(chip).getByText(name);
      const measure = (): { state: string | null; labelLeft: number; width: number } => ({
        state: chip.getAttribute("aria-pressed"),
        labelLeft: label.getBoundingClientRect().left - chip.getBoundingClientRect().left,
        width: chip.getBoundingClientRect().width,
      });
      const states = [measure()];
      // Mixed, then pressed, then unpressed, then pressed again.
      for (let step = 0; step < 3; step += 1) {
        await userEvent.click(chip);
        states.push(measure());
      }
      await expect(states.map((entry) => entry.state)).toEqual(["mixed", "true", "false", "true"]);
      const [first] = states;
      for (const entry of states) {
        await expect(Math.abs(entry.labelLeft - (first?.labelLeft ?? 0))).toBeLessThanOrEqual(0.5);
        await expect(Math.abs(entry.width - (first?.width ?? 0))).toBeLessThanOrEqual(0.5);
      }
    }
  },
};
