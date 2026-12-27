import { afterEach, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { cleanup, render } from "@alexgorbatchev/bun-browser-test/react";
import type { ReactElement } from "react";
import { DensityProvider } from "../DensityProvider";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { FormDialog } from "../FormDialog";
import { Input } from "../Input";
import { Switch } from "../Switch";
import "../../../.storybook/preview.css";

afterEach(cleanup);

const lastControls: [name: string, control: ReactElement][] = [
  ["a switch", <Switch key="switch" aria-label="Administrator" />],
  ["a checkbox", <Checkbox key="checkbox" aria-label="Administrator" />],
  [
    "a small button",
    <Button key="button" size="xs" className="self-start">
      Add another
    </Button>,
  ],
];

test.each(lastControls)("a short form ending in %s does not scroll at touch density", async (_name, control) => {
  await render(
    <DensityProvider density="touch">
      <FormDialog open onOpenChange={() => {}} title="Invite someone" submitLabel="Invite">
        <Input aria-label="Name" />
        {control}
      </FormDialog>
    </DensityProvider>,
  );
  const dialog = page.getByRole("dialog", { name: "Invite someone" });
  await expect.element(dialog).toBeVisible();
  const viewport = dialog.element().querySelector("[data-slot=scroll-area-viewport]")!;
  expect(viewport.scrollHeight).toBe(viewport.clientHeight);
});
