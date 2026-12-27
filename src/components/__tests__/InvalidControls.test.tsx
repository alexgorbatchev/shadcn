import type { ReactElement } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { RadioGroup, RadioGroupItem } from "../RadioGroup";
import { Switch } from "../Switch";
import { ThemeProvider } from "../ThemeProvider";
import { Toggle } from "../Toggle";
import "../../../.storybook/preview.css";

const controls: [name: string, control: ReactElement][] = [
  ["outline button", <Button key="1" variant="outline" aria-invalid data-testid="control" />],
  ["ghost button", <Button key="2" variant="ghost" aria-invalid data-testid="control" />],
  ["badge link", <Badge key="3" variant="outline" aria-invalid data-testid="control" render={<a href="#tag" />} />],
  ["checkbox", <Checkbox key="4" aria-invalid data-testid="control" />],
  ["checked checkbox", <Checkbox key="5" aria-invalid defaultChecked data-testid="control" />],
  [
    "checked radio",
    <RadioGroup key="6" defaultValue="a">
      <RadioGroupItem value="a" aria-invalid data-testid="control" />
    </RadioGroup>,
  ],
  ["switch", <Switch key="7" aria-invalid data-testid="control" />],
  ["checked switch", <Switch key="8" aria-invalid defaultChecked data-testid="control" />],
  ["pressed toggle", <Toggle key="9" aria-invalid defaultPressed data-testid="control" />],
];

/** The width of the widest ring and of the outline that the element paints outside its border. */
function getHalo(element: Element): number {
  const { boxShadow, outlineStyle, outlineWidth } = getComputedStyle(element);
  const spreads = Array.from(boxShadow.matchAll(/0px 0px 0px ([\d.]+)px/g), ([, spread]) => Number(spread));
  return Math.max(0, ...spreads, outlineStyle === "none" ? 0 : Number.parseFloat(outlineWidth));
}

test.each(controls)("an invalid %s has a red border, and a halo only while it has focus", async (_name, control) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div className="p-8">
        {control}
        <i data-testid="red" className="text-destructive" />
      </div>
    </ThemeProvider>,
  );
  const element = screen.getByTestId("control").element();
  await Promise.all(element.getAnimations().map((animation) => animation.finished));
  expect(getComputedStyle(element).borderTopColor).toBe(getComputedStyle(screen.getByTestId("red").element()).color);
  expect(getHalo(element)).toBe(0);
  await userEvent.tab();
  expect(document.activeElement).toBe(element);
  await expect.poll(() => getHalo(element)).toBeGreaterThan(0);
});

test("a focused badge link shows no outline apart from its border", async () => {
  const screen = await render(<Badge render={<a href="#tag" />}>Tag</Badge>);
  await userEvent.tab();
  expect(getComputedStyle(screen.getByRole("link").element()).outlineStyle).toBe("none");
});
