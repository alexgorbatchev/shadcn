import { render } from "vitest-browser-react";
import { expect, test } from "vitest";
import { PlusIcon } from "lucide-react";
import "../../../.storybook/preview.css";
import { Badge } from "../Badge.js";
import { Button } from "../Button.js";
import { ButtonLink } from "../ButtonLink.js";
import { Kbd } from "../Kbd.js";
import { Toggle } from "../Toggle.js";
import { ToggleGroup, ToggleGroupItem } from "../ToggleGroup.js";

test("trims cap-to-alphabetic text boxes in Button, ButtonLink, Toggle, ToggleGroupItem, and Badge", async () => {
  const screen = await render(
    <div>
      <Button data-testid="btn-bare">
        <PlusIcon data-icon="inline-start" />
        Tasks {2}
      </Button>
      <Button data-testid="btn-span">
        <PlusIcon data-icon="inline-start" />
        <span>Tasks 2</span>
        <Kbd>K</Kbd>
      </Button>
      <Button data-testid="btn-inline" size="inline" variant="link">
        <span>Inline link</span>
      </Button>
      <ButtonLink data-testid="link-bare" href="#x">
        <PlusIcon data-icon="inline-start" />
        Open
      </ButtonLink>
      <Toggle data-testid="toggle-bare">
        <PlusIcon data-icon="inline-start" />
        Plans 1
      </Toggle>
      <ToggleGroup defaultValue={["a"]}>
        <ToggleGroupItem data-testid="group-bare" value="a">
          <PlusIcon data-icon="inline-start" />
          Ideas 3
        </ToggleGroupItem>
      </ToggleGroup>
      <Badge data-testid="badge-bare" variant="secondary">
        <PlusIcon data-icon="inline-start" />
        argument
      </Badge>
    </div>,
  );

  for (const id of ["btn-bare", "btn-span", "link-bare", "toggle-bare", "group-bare", "badge-bare"]) {
    const el = screen.getByTestId(id).element();
    const label = el.querySelector<HTMLElement>("span");
    expect(label, `${id} should have a label span`).not.toBeNull();
    const style = getComputedStyle(label!);
    expect(style.textBoxTrim, `${id} textBoxTrim`).toBe("trim-both");
    expect(style.textBoxEdge, `${id} textBoxEdge`).toBe("cap alphabetic");
  }

  // Inline buttons stay untrimmed so they keep the surrounding text's baseline.
  const inlineLabel = screen.getByTestId("btn-inline").element().querySelector<HTMLElement>("span");
  expect(inlineLabel).not.toBeNull();
  expect(getComputedStyle(inlineLabel!).textBoxTrim).toBe("none");

  // Kbd hints inside buttons are excluded from text-box trimming.
  const kbd = screen.getByTestId("btn-span").element().querySelector<HTMLElement>("[data-slot=kbd]");
  expect(kbd).not.toBeNull();
  expect(getComputedStyle(kbd!).textBoxTrim).toBe("none");
});
