import { useRef, useState, type ReactElement } from "react";
import { expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { createCommands } from "../../command-core/createCommands";
import type { ICommand } from "../../command-core/types";
import { CommandButton } from "../CommandButton";
import { CommandMenuItems } from "../CommandMenuItems";
import { CommandProvider } from "../CommandProvider";
import { ShortcutHint } from "../ShortcutHint";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../../DropdownMenu";
import { useCommands } from "../hooks/useCommands";
import "../../../../.storybook/preview.css";

function createRegistry() {
  return createCommands({ context: () => undefined, platform: "linux" });
}

interface IAreaProps {
  name: string;
  list: readonly ICommand[];
}

function Area({ name, list }: IAreaProps): ReactElement {
  const area = useRef<HTMLElement>(null);
  useCommands(list, { within: area });
  return (
    <section ref={area} tabIndex={-1} aria-label={name}>
      {name}
    </section>
  );
}

interface IModeProps {
  onRun: () => void;
}

function CropMode({ onRun }: IModeProps): ReactElement {
  useCommands([{ id: "crop.apply", label: "Apply crop", shortcuts: ["A"], run: onRun }], { exclusive: true });
  return <p>Cropping</p>;
}

test("a shortcut goes to the area that has the focus and to the page outside it", async () => {
  const run = vi.fn<(place: string) => void>();
  const commands = createRegistry();
  commands.add([{ id: "page.delete", label: "Delete page", shortcuts: ["X"], run: () => run("page") }]);
  await render(
    <CommandProvider commands={commands}>
      <Area
        name="Layers"
        list={[{ id: "layer.delete", label: "Delete layer", shortcuts: ["X"], run: () => run("layer") }]}
      />
      <button type="button">Elsewhere</button>
    </CommandProvider>,
  );
  await page.getByRole("region", { name: "Layers" }).click();
  await userEvent.keyboard("x");
  await page.getByRole("button", { name: "Elsewhere" }).click();
  await userEvent.keyboard("x");
  expect(run.mock.calls).toEqual([["layer"], ["page"]]);
});

test("a mode switches earlier shortcuts off while it lasts and leaves buttons for them working", async () => {
  const run = vi.fn<(id: string) => void>();
  function Editor(): ReactElement {
    const [isCropping, setCropping] = useState(false);
    useCommands([{ id: "archive", label: "Archive", shortcuts: ["A"], run: () => run("archive") }]);
    return (
      <>
        <button type="button" onClick={() => setCropping((value) => !value)}>
          Crop
        </button>
        <CommandButton commandId="archive" />
        {isCropping && <CropMode onRun={() => run("crop")} />}
      </>
    );
  }
  await render(
    <CommandProvider commands={createRegistry()}>
      <Editor />
    </CommandProvider>,
  );
  const mode = page.getByRole("button", { name: "Crop" });
  await userEvent.keyboard("a");
  await mode.click();
  await userEvent.keyboard("a");
  await page.getByRole("button", { name: "Archive" }).click();
  await mode.click();
  await userEvent.keyboard("a");
  expect(run.mock.calls).toEqual([["archive"], ["crop"], ["archive"], ["archive"]]);
});

test("a command runs with the state of the latest render", async () => {
  const run = vi.fn<(count: number) => void>();
  function Counter(): ReactElement {
    const [count, setCount] = useState(0);
    useCommands([{ id: "save", label: `Save ${count}`, shortcuts: ["Mod+S"], run: () => run(count) }]);
    return (
      <>
        <button type="button" onClick={() => setCount((value) => value + 1)}>
          Add
        </button>
        <CommandButton commandId="save" />
      </>
    );
  }
  const screen = await render(
    <CommandProvider commands={createRegistry()}>
      <Counter />
    </CommandProvider>,
  );
  await page.getByRole("button", { name: "Add" }).click();
  await expect.element(page.getByRole("button", { name: "Save 1" })).toBeVisible();
  await userEvent.keyboard("{Control>}s{/Control}");
  expect(run.mock.calls).toEqual([[1]]);
  await screen.unmount();
  await userEvent.keyboard("{Control>}s{/Control}");
  expect(run.mock.calls).toEqual([[1]]);
});

test("buttons, hints and menu sections of commands that are not offered are left out", async () => {
  const commands = createRegistry();
  commands.add([
    { id: "open", label: "Open", run: () => undefined },
    { id: "hidden", label: "Hidden", shortcuts: ["H"], when: () => false, run: () => undefined },
    { id: "close", label: "Close", run: () => undefined },
  ]);
  await render(
    <CommandProvider commands={commands}>
      <CommandButton commandId="hidden" />
      <ShortcutHint commandId="hidden" />
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>File</DropdownMenuTrigger>
        <DropdownMenuContent aria-label="File">
          <CommandMenuItems sections={[["open"], ["hidden"], ["close", "hidden"]]} />
        </DropdownMenuContent>
      </DropdownMenu>
    </CommandProvider>,
  );
  const menu = page.getByRole("menu", { name: "File" });
  await expect.element(menu).toBeVisible();
  expect(
    menu
      .getByRole("menuitem")
      .elements()
      .map((item) => item.textContent),
  ).toEqual(["Open", "Close"]);
  expect(menu.getByRole("separator").elements()).toHaveLength(1);
  expect(page.getByRole("button", { name: "Hidden", includeHidden: true }).elements()).toEqual([]);
  expect(page.getByRole("img", { name: "H", includeHidden: true }).elements()).toEqual([]);
});

test("a command component outside a provider says what is missing", async () => {
  await expect(render(<CommandButton commandId="save" />)).rejects.toThrow(
    "Command components and hooks require CommandProvider.",
  );
});
