import type { ReactElement } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { DEFAULT_THEME_PRESET, THEME_PRESETS } from "../../theme/constants";
import type { Density } from "../../density/types";
import { Badge } from "../Badge";
import { Alert, AlertDescription, AlertTitle } from "../Alert";
import { Button } from "../Button";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxValue,
} from "../Combobox";
import { DensityProvider } from "../DensityProvider";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../Field";
import { Input } from "../Input";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupTextarea } from "../InputGroup";
import { Kbd } from "../Kbd";
import { NumberField, NumberFieldGroup, NumberFieldInput } from "../NumberField";
import { OptionSelect } from "../OptionSelect";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../Select";
import { TagInput } from "../TagInput";
import { Textarea } from "../Textarea";
import { ThemeProvider } from "../ThemeProvider";
import { Toggle } from "../Toggle";
import "../../../.storybook/preview.css";

const DENSITIES: readonly Density[] = ["compact", "comfortable", "desktop", "touch"];
const THEMES = ["light", "dark"] as const;
const PRESETS = THEME_PRESETS.map(({ value }) => value);
const OPTIONS = [
  { value: "bun", label: "Bun" },
  { value: "node", label: "Node.js" },
];
const RUNTIMES = ["Bun", "Node.js"];

function getSlot(scope: ParentNode, slot: string): HTMLElement {
  const element = scope.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
  if (!element) throw new Error(`no ${slot}`);
  return element;
}

function getTextRect(element: Element): DOMRect {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
}

/** The opacity an element is painted with, its ancestors' included. */
function getPaintedOpacity(element: Element | null): number {
  let opacity = 1;
  for (let node = element; node; node = node.parentElement) opacity *= Number(getComputedStyle(node).opacity);
  return opacity;
}

/** Paints CSS colours over each other, first at the bottom, and returns the result as 0-255 channels. */
function flatten(colors: readonly string[]): [number, number, number] {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("no canvas");
  for (const color of colors) {
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
  }
  const [red = 0, green = 0, blue = 0] = context.getImageData(0, 0, 1, 1).data;
  return [red, green, blue];
}

function getLuminance(channels: readonly number[]): number {
  const [red = 0, green = 0, blue = 0] = channels.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The contrast of an element's text against everything painted behind it. */
function getTextContrast(element: Element): number {
  const backgrounds: string[] = [];
  for (let node: Element | null = element; node; node = node.parentElement)
    backgrounds.unshift(getComputedStyle(node).backgroundColor);
  const back = getLuminance(flatten(backgrounds));
  const text = getLuminance(flatten([...backgrounds, getComputedStyle(element).color]));
  return (Math.max(back, text) + 0.05) / (Math.min(back, text) + 0.05);
}

test.each(THEMES)("every disabled field looks like a disabled outline button in %s", async (theme) => {
  const screen = await render(
    <ThemeProvider forcedTheme={theme}>
      <Button variant="outline" disabled>
        Button
      </Button>
      <OptionSelect aria-label="Option select" options={OPTIONS} defaultValue="bun" disabled />
      <Input aria-label="Input" defaultValue="Bun" disabled />
      <Textarea aria-label="Textarea" defaultValue="Bun" disabled />
      <InputGroup>
        <InputGroupAddon>Name</InputGroupAddon>
        <InputGroupInput aria-label="Grouped input" defaultValue="Bun" disabled />
      </InputGroup>
      <Combobox items={RUNTIMES} defaultValue="Bun" disabled>
        <ComboboxInput aria-label="Combobox" />
      </Combobox>
      <NumberField defaultValue={2} disabled>
        <NumberFieldGroup>
          <NumberFieldInput aria-label="Number" />
        </NumberFieldGroup>
      </NumberField>
      <TagInput label="Tags" options={RUNTIMES} defaultValue={["Bun"]} disabled />
    </ThemeProvider>,
  );
  const button = getComputedStyle(screen.getByRole("button", { name: "Button" }).element());
  const frames: Record<string, string> = {
    "Grouped input": "input-group",
    Combobox: "input-group",
    Number: "number-field-group",
    Tags: "combobox-chips",
  };
  for (const name of ["Option select", "Input", "Textarea", "Grouped input", "Combobox", "Number", "Tags"]) {
    const control = screen.getByLabelText(name, { exact: true }).element();
    const slot = frames[name];
    const frame = slot ? control.closest(`[data-slot="${slot}"]`) : control;
    if (!frame) throw new Error(`no frame around ${name}`);
    const style = getComputedStyle(frame);
    expect(style.borderTopStyle, name).toBe("dashed");
    expect(style.borderTopColor, name).toBe(button.borderTopColor);
    expect(style.backgroundColor, name).toBe(button.backgroundColor);
    expect(getComputedStyle(control).color, name).toBe(button.color);
    expect(getPaintedOpacity(control), name).toBe(1);
  }
});

test("valid fields draw equally prominent focus indicators", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <style>{"* { transition: none !important; }"}</style>
      <Input aria-label="Input" />
      <InputGroup>
        <InputGroupInput aria-label="Grouped input" />
      </InputGroup>
      <Combobox items={RUNTIMES}>
        <ComboboxInput aria-label="Combobox" />
      </Combobox>
    </ThemeProvider>,
  );
  const input = screen.getByLabelText("Input", { exact: true }).element();
  const ringOf = (element: Element | null): string => (element ? getComputedStyle(element).boxShadow : "none");
  await userEvent.click(input);
  const weight = ringOf(input);
  expect(weight).not.toBe("none");
  for (const [name, frame] of [
    ["Grouped input", '[data-slot="input-group"]'],
    ["Combobox", '[data-slot="input-group"]'],
  ] as const) {
    const control = screen.getByLabelText(name, { exact: true }).element();
    for (let tabs = 0; tabs < 3 && document.activeElement !== control; tabs += 1) await userEvent.tab();
    expect(document.activeElement, name).toBe(control);
    expect(ringOf(control.closest(frame)), name).toBe(weight);
  }
});

const INVALID_FOCUS_CONFIGURATIONS = [
  [DEFAULT_THEME_PRESET, "light"],
  [DEFAULT_THEME_PRESET, "dark"],
  ["shadcn", "light"],
  ["shadcn", "dark"],
  ["nord", "light"],
  ["nord", "dark"],
] as const;

test.each(INVALID_FOCUS_CONFIGURATIONS)(
  "keyboard focus moves between invalid fields in %s %s",
  async (preset, forcedTheme) => {
    const screen = await render(
      <ThemeProvider preset={preset} forcedTheme={forcedTheme}>
        <FieldGroup className="p-2">
          <Input aria-label="Invalid input" aria-invalid />
          <Select items={OPTIONS}>
            <SelectTrigger aria-label="Invalid select" aria-invalid>
              <SelectValue />
            </SelectTrigger>
          </Select>
          <Textarea aria-label="Invalid textarea" aria-invalid />
          <Combobox>
            <ComboboxInput aria-label="Invalid combobox" aria-invalid showTrigger={false} />
          </Combobox>
          <Combobox multiple defaultValue={["TypeScript", "JavaScript"]}>
            <ComboboxChips className="max-w-36">
              <ComboboxValue>
                {(values: string[]) => (
                  <>
                    {values.map((value) => (
                      <ComboboxChip key={value}>{value}</ComboboxChip>
                    ))}
                    <ComboboxChipsInput aria-label="Invalid multiple combobox" aria-invalid />
                  </>
                )}
              </ComboboxValue>
            </ComboboxChips>
          </Combobox>
          <OptionSelect options={OPTIONS} aria-label="Invalid option select" aria-invalid />
          <InputGroup>
            <InputGroupInput aria-label="Invalid grouped input" aria-invalid />
          </InputGroup>
          <InputGroup>
            <InputGroupTextarea
              aria-label="Invalid grouped textarea"
              aria-invalid
              defaultValue={"First line\nSecond line"}
            />
          </InputGroup>
          <Field data-invalid>
            <Input aria-label="Invalid project name" aria-invalid aria-describedby="project-error" />
            <FieldError id="project-error">Enter a project name.</FieldError>
          </Field>
        </FieldGroup>
      </ThemeProvider>,
    );
    const firstChip = screen.getByText("TypeScript").element().getBoundingClientRect();
    const secondChip = screen.getByText("JavaScript").element().getBoundingClientRect();
    expect(secondChip.top).toBeGreaterThan(firstChip.top);

    const controls = [
      [screen.getByLabelText("Invalid input").element(), null],
      [screen.getByRole("combobox", { name: "Invalid select", exact: true }).element(), null],
      [screen.getByLabelText("Invalid textarea").element(), null],
      [screen.getByLabelText("Invalid combobox", { exact: true }).element(), "input-group"],
      [screen.getByLabelText("Invalid multiple combobox").element(), "combobox-chips"],
      [screen.getByRole("combobox", { name: "Invalid option select" }).element(), null],
      [screen.getByLabelText("Invalid grouped input").element(), "input-group"],
      [screen.getByLabelText("Invalid grouped textarea").element(), "input-group"],
      [screen.getByLabelText("Invalid project name").element(), null],
    ] as const;

    let previousFrame: Element | null = null;
    for (const [control, slot] of controls) {
      const frame = slot ? control.closest(`[data-slot="${slot}"]`) : control;
      expect(frame).not.toBeNull();
      expect(control).toHaveAttribute("aria-invalid", "true");
      const rest = getComputedStyle(frame!);
      const errorBorder = rest.borderTopColor;
      expect(rest.outlineStyle, control.getAttribute("aria-label") ?? control.id).toBe("none");

      await userEvent.tab();

      expect(control).toHaveFocus();
      const focused = getComputedStyle(frame!);
      expect(focused.borderTopColor).toBe(errorBorder);
      expect(focused.outlineStyle).toBe("solid");
      expect(focused.outlineWidth).toBe("1px");
      expect(focused.outlineOffset).toBe("2px");
      expect(focused.outlineColor, control.getAttribute("aria-label") ?? control.id).not.toBe(errorBorder);
      if (previousFrame) expect(getComputedStyle(previousFrame).outlineStyle).toBe("none");
      previousFrame = frame;
    }

    await expect
      .element(screen.getByLabelText("Invalid project name"))
      .toHaveAccessibleDescription("Enter a project name.");
  },
);

test.each(DENSITIES)("a select's value lines up with an input's in %s density", async (density) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density={density}>
        <Input aria-label="Input" />
        <OptionSelect aria-label="Select" options={OPTIONS} defaultValue="bun" width="full" />
      </DensityProvider>
    </ThemeProvider>,
  );
  const input = screen.getByLabelText("Input").element();
  const trigger = screen.getByLabelText("Select").element();
  const value = getSlot(trigger, "select-value");
  const style = getComputedStyle(input);
  const textStart =
    input.getBoundingClientRect().left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft);
  expect(Math.abs(getTextRect(value).left - textStart)).toBeLessThanOrEqual(0.5);
  expect(getComputedStyle(value).fontSize).toBe(style.fontSize);
});

test.each(DENSITIES)("dropdown fields share a placeholder and a chevron position in %s density", async (density) => {
  const chips = (values: readonly string[]): ReactElement => (
    <>
      {values.map((value) => (
        <ComboboxChip key={value}>{value}</ComboboxChip>
      ))}
      <ComboboxChipsInput aria-label={values.length ? "Filled" : "Empty"} placeholder="Any" />
      <ComboboxTrigger aria-label="Show choices" className="ms-auto shrink-0" />
    </>
  );
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density={density}>
        <div style={{ width: 320 }}>
          <OptionSelect aria-label="Select" options={OPTIONS} placeholder="Any" width="full" />
          <Combobox items={RUNTIMES}>
            <ComboboxInput aria-label="Single" placeholder="Any" />
          </Combobox>
          {[[], ["Bun"]].map((values) => (
            <Combobox key={values.length} items={RUNTIMES} multiple defaultValue={values}>
              <ComboboxChips>
                <ComboboxValue>{chips}</ComboboxValue>
              </ComboboxChips>
            </Combobox>
          ))}
        </div>
      </DensityProvider>
    </ThemeProvider>,
  );
  const frames = [
    screen.getByLabelText("Select").element(),
    screen.getByLabelText("Single").element().closest('[data-slot="input-group"]'),
    screen.getByLabelText("Empty").element().closest('[data-slot="combobox-chips"]'),
    screen.getByLabelText("Filled").element().closest('[data-slot="combobox-chips"]'),
  ];
  const chevrons = frames.map((frame) => frame?.querySelector(".lucide-chevron-down")?.getBoundingClientRect().right);
  for (const chevron of chevrons) expect(Math.abs((chevron ?? 0) - (chevrons[0] ?? 0))).toBeLessThanOrEqual(0.5);

  const single = getComputedStyle(screen.getByLabelText("Single").element(), "::placeholder");
  const empty = getComputedStyle(screen.getByLabelText("Empty").element(), "::placeholder");
  const select = getComputedStyle(getSlot(screen.getByLabelText("Select").element(), "select-value"));
  for (const style of [empty, select]) {
    expect(style.fontSize).toBe(single.fontSize);
    expect(style.color).toBe(single.color);
  }
});

test.each(DENSITIES)("an open select's popup lies exactly over its trigger in %s density", async (density) => {
  const item = (option: { value: string; label: string }): ReactElement => (
    <SelectItem key={option.value} value={option.value}>
      {option.label}
    </SelectItem>
  );
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density={density}>
        <div style={{ width: 280, padding: "160px 40px" }}>
          {[true, false].map((isGrouped) => (
            <Select key={String(isGrouped)} items={OPTIONS} defaultValue="bun">
              <SelectTrigger aria-label={isGrouped ? "Grouped" : "Plain"} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {isGrouped ? <SelectGroup>{OPTIONS.map(item)}</SelectGroup> : OPTIONS.map(item)}
              </SelectContent>
            </Select>
          ))}
        </div>
      </DensityProvider>
    </ThemeProvider>,
  );
  for (const name of ["Grouped", "Plain"]) {
    const trigger = screen.getByLabelText(name).element();
    await userEvent.click(trigger);
    const option = screen.getByRole("option", { name: "Bun" });
    await expect.element(option).toHaveFocus();
    const popup = option.element().closest('[data-slot="select-content"]');
    if (!popup) throw new Error("no popup");
    const edges = (element: Element): number[] => {
      const rect = element.getBoundingClientRect();
      return [Math.round(rect.left), Math.round(rect.right)];
    };
    await expect.poll(() => edges(popup), { message: name }).toEqual(edges(trigger));
    const optionText = getTextRect(getSlot(option.element(), "control-label"));
    const valueText = getTextRect(getSlot(trigger, "select-value"));
    expect(Math.abs(optionText.left - valueText.left), name).toBeLessThanOrEqual(0.5);
    expect(optionText.width, name).toBeCloseTo(valueText.width, 0);
    await userEvent.keyboard("{Escape}");
    await expect.element(option).not.toBeInTheDocument();
  }
});

test.each(DENSITIES)(
  "a list opened below a narrow select starts at the select's edge in %s density",
  async (density) => {
    const screen = await render(
      <ThemeProvider forcedTheme="light">
        <DensityProvider density={density}>
          <div style={{ padding: "16px 160px" }}>
            <Select items={OPTIONS} defaultValue="bun">
              <SelectTrigger aria-label="Narrow">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </DensityProvider>
      </ThemeProvider>,
    );
    const trigger = screen.getByLabelText("Narrow").element();
    await userEvent.click(trigger);
    const option = screen.getByRole("option", { name: "Bun" });
    await expect.element(option).toHaveFocus();
    const popup = option.element().closest('[data-slot="select-content"]');
    if (!popup) throw new Error("no popup");
    await expect
      .poll(() => Math.abs(popup.getBoundingClientRect().left - trigger.getBoundingClientRect().left))
      .toBeLessThanOrEqual(0.5);

    // The tick stands as far from its row's end as the text from the row's start, with a small minimum.
    const row = option.element().getBoundingClientRect();
    const textInset = getTextRect(getSlot(option.element(), "control-label")).left - row.left;
    const tickInset = row.right - getSlot(option.element(), "select-item-indicator").getBoundingClientRect().right;
    expect(Math.abs(tickInset - Math.max(4, textInset))).toBeLessThanOrEqual(1);
  },
);

test("a scrolled select's arrow covers the options under it, and a highlighted option stays clear of the arrows", async () => {
  const options = Array.from({ length: 80 }, (_, index) => `Project ${index + 1}`);
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div style={{ paddingTop: "45vh" }}>
        <Select defaultValue="Project 40">
          <SelectTrigger aria-label="Project">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {options.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByLabelText("Project"));
  await expect.element(screen.getByRole("option", { name: "Project 40" })).toHaveFocus();
  await expect.poll(() => document.querySelector('[data-slot="select-scroll-up-button"]')).not.toBeNull();
  const arrow = getSlot(document, "select-scroll-up-button");
  const strip = arrow.getBoundingClientRect();
  for (const ratio of [0.1, 0.3, 0.5, 0.7, 0.9]) {
    const top = document.elementFromPoint(strip.left + strip.width / 4, strip.top + strip.height * ratio);
    expect(arrow.contains(top), `${ratio} of the way down the arrow`).toBe(true);
  }
  // Far enough to scroll the list, and not to its start, where the arrow goes away.
  await userEvent.keyboard("{ArrowUp>30}");
  await expect.element(screen.getByRole("option", { name: "Project 10", exact: true })).toHaveFocus();
  const highlighted = screen.getByRole("option", { name: "Project 10", exact: true }).element().getBoundingClientRect();
  expect(highlighted.top).toBeGreaterThanOrEqual(arrow.getBoundingClientRect().bottom - 1);
});

test.each(["horizontal", "responsive"] as const)(
  "a %s field's label keeps its longest word clear of the control beside it",
  async (orientation) => {
    const screen = await render(
      <ThemeProvider forcedTheme="light">
        <DensityProvider density="touch">
          <FieldGroup style={{ width: orientation === "horizontal" ? 342 : 450 }}>
            <Field orientation={orientation}>
              <FieldLabel htmlFor="name">Configuration repository name</FieldLabel>
              <Input id="name" defaultValue="updated-project" />
              <FieldDescription>
                Choose a recognizable name for the repository, so that people find it in a long list.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </DensityProvider>
      </ThemeProvider>,
    );
    const text = getTextRect(screen.getByText("Configuration repository name").element());
    const input = screen.getByRole("textbox").element().getBoundingClientRect();
    expect(input.top).toBeLessThan(text.bottom);
    expect(input.left - text.right).toBeGreaterThanOrEqual(7.5);
  },
);

test("toggles in a row too narrow for them keep their content inside", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div style={{ display: "flex", width: 120 }}>
        <Toggle>Bookmark this page</Toggle>
        <Toggle>Remember it</Toggle>
      </div>
    </ThemeProvider>,
  );
  for (const name of ["Bookmark this page", "Remember it"]) {
    const toggle = screen.getByRole("button", { name }).element();
    const style = getComputedStyle(toggle);
    const text = getTextRect(toggle);
    const box = toggle.getBoundingClientRect();
    expect(text.left - box.left).toBeGreaterThanOrEqual(parseFloat(style.paddingLeft));
    expect(box.right - text.right).toBeGreaterThanOrEqual(parseFloat(style.paddingRight));
  }
});

test.each(THEMES)("a key hint in a disabled filled button stays readable in %s", async (theme) => {
  const screen = await render(
    <ThemeProvider forcedTheme={theme}>
      <div className="bg-background">
        {(["default", "success", "warning"] as const).map((variant) => (
          <Button key={variant} variant={variant} disabled>
            Send <Kbd>{variant}</Kbd>
          </Button>
        ))}
      </div>
    </ThemeProvider>,
  );
  for (const variant of ["default", "success", "warning"])
    expect(getTextContrast(screen.getByText(variant).element()), variant).toBeGreaterThanOrEqual(4.5);
});

test.each(PRESETS.flatMap((preset) => THEMES.map((theme) => [preset, theme] as const)))(
  "status text reads at 4.5:1 on every surface in the %s preset, %s",
  async (preset, theme) => {
    const screen = await render(
      <ThemeProvider forcedTheme={theme} preset={preset}>
        {["bg-background", "bg-card", "bg-secondary", "bg-muted"].map((surface) => (
          <div key={surface} className={surface}>
            {(["default", "success", "warning", "info", "destructive"] as const).map((variant) => (
              <Alert key={variant} variant={variant} data-probe={`${variant} alert on ${surface}`}>
                <AlertTitle>Title</AlertTitle>
                <AlertDescription data-probe={`${variant} description on ${surface}`}>Description</AlertDescription>
              </Alert>
            ))}
            <Badge variant="outline" tone="warning" data-probe={`warning badge on ${surface}`}>
              Late
            </Badge>
          </div>
        ))}
        {["bg-muted", "bg-primary/15"].map((row) => (
          <div key={row} className="bg-background">
            <div className={row}>
              {["text-success", "text-warning", "text-destructive"].map((tone) => (
                <span key={tone} className={tone} data-probe={`${tone} on a ${row} row`}>
                  Status
                </span>
              ))}
            </div>
          </div>
        ))}
      </ThemeProvider>,
    );
    const failures = [...screen.container.querySelectorAll<HTMLElement>("[data-probe]")]
      .map((probe) => [probe.dataset["probe"], Number(getTextContrast(probe).toFixed(2))] as const)
      .filter(([, contrast]) => contrast < 4.5);
    expect(failures).toEqual([]);
  },
);

test("an ordered list's padding holds its widest expected marker", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div className="typeset">
        <ol start={99} data-marker="99. ">
          <li>Item</li>
        </ol>
        <ol type="i" start={8} data-marker="viii. ">
          <li>Item</li>
        </ol>
      </div>
    </ThemeProvider>,
  );
  for (const list of screen.container.querySelectorAll("ol")) {
    const item = list.querySelector("li");
    const marker = document.createElement("span");
    marker.style.cssText = "position: absolute; white-space: pre";
    marker.textContent = list.dataset["marker"] ?? "";
    if (!item) throw new Error("no item");
    item.append(marker);
    const width = marker.getBoundingClientRect().width;
    marker.remove();
    // Layout rounds each length to 1/64px, so equal widths can differ by one step.
    const padding = item.getBoundingClientRect().left - list.getBoundingClientRect().left;
    expect(padding).toBeGreaterThanOrEqual(width - 1 / 64);
  }
});
