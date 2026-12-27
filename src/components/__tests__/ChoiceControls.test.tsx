import type { ReactElement } from "react";
import { expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { THEME_PRESETS } from "../../theme/constants";
import type { Density } from "../../density/types";
import { Checkbox } from "../Checkbox";
import { DensityProvider } from "../DensityProvider";
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "../Field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../input-otp/InputOTP";
import { InputGroup, InputGroupInput } from "../InputGroup";
import { OptionCard, OptionCardGroup } from "../OptionCardGroup";
import { RadioGroup, RadioGroupItem } from "../RadioGroup";
import { StarRating } from "../StarRating";
import { Switch } from "../Switch";
import { Textarea } from "../Textarea";
import { ThemeProvider } from "../ThemeProvider";
import { Toggle } from "../Toggle";
import "../../../.storybook/preview.css";

const DENSITIES: readonly Density[] = ["compact", "comfortable", "desktop", "touch"];
const PRESETS = THEME_PRESETS.map(({ value }) => value);
const APPEARANCES = PRESETS.flatMap((preset) => (["light", "dark"] as const).map((theme) => [preset, theme] as const));
const LONG_LABEL = "Hold the rollout until every instance reports that it is healthy again";

function query(scope: ParentNode, selector: string): HTMLElement {
  const element = scope.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`no ${selector}`);
  return element;
}

/** The height at which the capitals of an element's first line are centred, from the font's own metrics. */
function getFirstLineCenter(element: Element): number {
  const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode();
  const context = document.createElement("canvas").getContext("2d");
  if (!text?.parentElement || !context) throw new Error("no text");
  const range = document.createRange();
  range.setStart(text, 0);
  range.setEnd(text, 1);
  const glyph = range.getBoundingClientRect();
  const style = getComputedStyle(text.parentElement);
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const metrics = context.measureText("H");
  const content = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
  const baseline = glyph.top + (glyph.height - content) / 2 + metrics.fontBoundingBoxAscent;
  return baseline - metrics.actualBoundingBoxAscent / 2;
}

const MARKS: readonly (readonly [name: string, mark: string, label: string, control: ReactElement])[] = [
  [
    "checkbox field",
    '[data-slot="checkbox"]',
    '[data-slot="field-label"]',
    <Field key="checkbox" orientation="horizontal">
      <Checkbox id="checkbox" />
      <FieldLabel htmlFor="checkbox">{LONG_LABEL}</FieldLabel>
    </Field>,
  ],
  [
    "radio field",
    '[data-slot="radio-group-item"]',
    '[data-slot="field-label"]',
    <RadioGroup key="radio" aria-label="Rollout">
      <Field orientation="horizontal">
        <RadioGroupItem id="radio" value="hold" />
        <FieldLabel htmlFor="radio">{LONG_LABEL}</FieldLabel>
      </Field>
    </RadioGroup>,
  ],
  [
    "switch field with a description",
    '[data-slot="switch"]',
    '[data-slot="field-label"]',
    <Field key="switch" orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="switch">{LONG_LABEL}</FieldLabel>
        <FieldDescription>Applies to the next rollout.</FieldDescription>
      </FieldContent>
      <Switch id="switch" />
    </Field>,
  ],
  [
    "field card",
    '[data-slot="checkbox"]',
    '[data-slot="field-title"], [data-slot="field-content"] > :first-child',
    <FieldLabel key="card">
      <Field orientation="horizontal">
        <Checkbox />
        <FieldContent>
          <FieldTitle>{LONG_LABEL}</FieldTitle>
          <FieldDescription>Applies to the next rollout.</FieldDescription>
        </FieldContent>
      </Field>
    </FieldLabel>,
  ],
  [
    "option card",
    '[data-slot="option-card-radio"]',
    '[data-slot="option-card-label"]',
    <OptionCardGroup key="option" aria-label="Rollout">
      <OptionCard value="hold" label={LONG_LABEL} description="Applies to the next rollout." />
    </OptionCardGroup>,
  ],
];

test.each(DENSITIES)("a mark is centred on the first line of its label in %s density", async (density) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density={density}>
        <div style={{ width: 260 }}>
          {MARKS.map(([name, , , control]) => (
            <div key={name} data-testid={name}>
              {control}
            </div>
          ))}
        </div>
      </DensityProvider>
    </ThemeProvider>,
  );
  for (const [name, mark, label] of MARKS) {
    const control = screen.getByTestId(name).element();
    const text = query(control, label);
    expect(text.getBoundingClientRect().height, `${name} wraps`).toBeGreaterThan(24);
    const box = query(control, mark).getBoundingClientRect();
    const offset = box.top + box.height / 2 - getFirstLineCenter(text);
    expect(Math.abs(offset), `${name} is ${offset.toFixed(2)}px off`).toBeLessThanOrEqual(0.5);
  }
});

type ControlState = "editable" | "readOnly" | "disabled";

const noop = (): void => {};

/** Every control that can be read-only, with the part that draws its frame. */
const FRAMES: readonly (readonly [name: string, frame: string, control: (state: ControlState) => ReactElement])[] = [
  [
    "checkbox",
    '[data-slot="checkbox"]',
    (state) => <Checkbox aria-label="Choice" readOnly={state === "readOnly"} disabled={state === "disabled"} />,
  ],
  [
    "switch",
    '[data-slot="switch"]',
    (state) => <Switch aria-label="Choice" readOnly={state === "readOnly"} disabled={state === "disabled"} />,
  ],
  [
    "radio",
    '[data-slot="radio-group-item"]',
    (state) => (
      <RadioGroup aria-label="Choice" readOnly={state === "readOnly"} disabled={state === "disabled"}>
        <RadioGroupItem aria-label="First" value="first" />
      </RadioGroup>
    ),
  ],
  [
    "option card",
    '[data-slot="option-card"]',
    (state) => (
      <OptionCardGroup aria-label="Choice" readOnly={state === "readOnly"} disabled={state === "disabled"}>
        <OptionCard value="first" label="First" />
      </OptionCardGroup>
    ),
  ],
  [
    "input group",
    '[data-slot="input-group"]',
    (state) => (
      <InputGroup>
        <InputGroupInput
          aria-label="Value"
          defaultValue="Fixed"
          readOnly={state === "readOnly"}
          disabled={state === "disabled"}
        />
      </InputGroup>
    ),
  ],
  [
    "textarea",
    '[data-slot="textarea"]',
    (state) => (
      <Textarea
        aria-label="Value"
        defaultValue="Fixed"
        readOnly={state === "readOnly"}
        disabled={state === "disabled"}
      />
    ),
  ],
  [
    "one-time code",
    '[data-slot="input-otp-slot"]',
    (state) => (
      <InputOTP
        aria-label="Code"
        maxLength={1}
        defaultValue="1"
        readOnly={state === "readOnly"}
        disabled={state === "disabled"}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
        </InputOTPGroup>
      </InputOTP>
    ),
  ],
];

/** What makes a frame look different from another: its fill, its edge and whether the edge is dashed. */
function describeFrame(frame: Element): string {
  const style = getComputedStyle(frame);
  return [style.backgroundColor, style.borderTopColor, style.borderTopStyle].join(" / ");
}

test.each(APPEARANCES)(
  "read-only, editable and disabled controls look different from each other in %s %s",
  async (preset, theme) => {
    const states = ["editable", "readOnly", "disabled"] as const;
    const screen = await render(
      <ThemeProvider forcedTheme={theme} preset={preset}>
        <style>{"* { transition: none !important; }"}</style>
        {FRAMES.flatMap(([name, , control]) =>
          states.map((state) => (
            <div key={`${name} ${state}`} data-testid={`${name} ${state}`}>
              {control(state)}
            </div>
          )),
        )}
      </ThemeProvider>,
    );
    for (const [name, selector] of FRAMES) {
      const frames = states.map((state) => query(screen.getByTestId(`${name} ${state}`).element(), selector));
      expect(new Set(frames.map(describeFrame)).size, `${name}: ${frames.map(describeFrame).join(" | ")}`).toBe(3);
    }
  },
);

test("a disabled control is drawn dashed and never faded as well", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <Toggle variant="outline" disabled>
        Bold
      </Toggle>
      {FRAMES.map(([name, , control]) => (
        <div key={name} data-testid={name}>
          {control("disabled")}
        </div>
      ))}
    </ThemeProvider>,
  );
  const frames = [
    ["toggle", screen.getByRole("button", { name: "Bold" }).element()] as const,
    ...FRAMES.map(([name, selector]) => [name, query(screen.getByTestId(name).element(), selector)] as const),
  ];
  for (const [name, frame] of frames) {
    expect(getComputedStyle(frame).borderTopStyle, name).toBe("dashed");
    for (let node: Element | null = frame; node; node = node.parentElement)
      expect(getComputedStyle(node).opacity, name).toBe("1");
  }
});

test.each([false, true])(
  "making a rating read-only blurs its Unrated draft and restores the saved rating (focusable %s)",
  async (focusable) => {
    const change = vi.fn();
    const rating = (readOnly: boolean) => (
      <StarRating
        label="Rating"
        value={5}
        commit="confirm"
        focusable={focusable}
        readOnly={readOnly}
        onValueChange={change}
      />
    );
    const screen = await render(rating(false));
    const five = screen.getByRole("radio", { name: "5 stars" });
    const unrated = screen.getByRole("radio", { name: "Unrated" });
    five.element().focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(unrated).toHaveFocus();
    await expect.element(unrated).toHaveAttribute("aria-checked", "true");
    expect(change).not.toHaveBeenCalled();

    // The owner can refuse the pending change by keeping the saved value.
    await screen.rerender(rating(true));
    await expect.element(five).toHaveAttribute("aria-checked", "true");
    await expect.element(unrated).not.toBeInTheDocument();
    expect(change).toHaveBeenCalledExactlyOnceWith(0);
    expect(screen.getByRole("radiogroup").element().contains(document.activeElement)).toBe(false);
  },
);

test.each(PRESETS)(
  "a read-only rating stands on a fill of its own, without moving its stars, in %s",
  async (preset) => {
    const screen = await render(
      <ThemeProvider forcedTheme="dark" preset={preset}>
        <StarRating label="Editable" value={3} clearable={false} onValueChange={noop} />
        <StarRating label="Read only" value={3} readOnly onValueChange={noop} />
      </ThemeProvider>,
    );
    const editable = screen.getByRole("radiogroup", { name: "Editable" }).element();
    const readOnly = screen.getByRole("radiogroup", { name: "Read only" }).element();
    expect(getComputedStyle(readOnly).backgroundColor).not.toBe(getComputedStyle(editable).backgroundColor);
    expect(readOnly.getBoundingClientRect().width).toBe(editable.getBoundingClientRect().width);
    expect(readOnly.getBoundingClientRect().height).toBe(editable.getBoundingClientRect().height);
  },
);
