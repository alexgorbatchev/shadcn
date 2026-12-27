import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { Button } from "../Button";
import { ButtonGroup, ButtonGroupSeparator } from "../ButtonGroup";
import "../../../.storybook/preview.css";

test.each([
  ["horizontal", "vertical"],
  ["vertical", "horizontal"],
] as const)("a separator in a %s group is a %s line across the group", async (groupOrientation, orientation) => {
  const screen = await render(
    <ButtonGroup orientation={groupOrientation}>
      <Button>Save</Button>
      <ButtonGroupSeparator />
      <Button>Save as</Button>
    </ButtonGroup>,
  );
  const separator = screen.getByRole("separator", { includeHidden: true });
  await expect.element(separator).toHaveAttribute("aria-orientation", orientation);
  const { width, height } = separator.element().getBoundingClientRect();
  const [thickness, length] = orientation === "vertical" ? [width, height] : [height, width];
  expect(thickness).toBe(1);
  expect(length).toBeGreaterThan(20);
});
