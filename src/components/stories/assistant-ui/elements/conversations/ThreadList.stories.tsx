import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";
import { ThreadList } from "../../../../assistant-ui/elements/ThreadList.js";
import { expectInOrder, expectSameEnd } from "../geometry.js";
const meta: Meta<typeof ThreadList> = {
  component: ThreadList,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ThreadList",
  render: (args) => <ThreadList {...args} />,
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof ThreadList>;

async function expectRowActions(canvasElement: HTMLElement, title: HTMLElement) {
  const canvas = within(canvasElement);
  const menu = canvas.queryByRole("button", { name: `Actions for ${title.textContent}` });
  if (menu) {
    await expectInOrder(title, menu);
    return;
  }
  await expectInOrder(
    title,
    canvas.getByRole("button", { name: `Rename ${title.textContent}` }),
    canvas.getByRole("button", { name: `Delete ${title.textContent}` }),
  );
}

export const Default: Story = {
  args: {
    threads: [
      { id: "one", title: "Workspace review", time: "Today" },
      { id: "two", title: "API design", time: "Yesterday", unread: true },
    ],
    activeIndex: 0,
    onActiveIndexChange: fn(),
    onRename: fn(),
    onDelete: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = await within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /^API design/ }));
    await expect(args.onActiveIndexChange).toHaveBeenCalledWith(1);
    const today = within(canvas.getByRole("button", { name: /^Workspace review/ })).getByText("Today");
    await expect(canvas.getByText("Conversations")).toBeVisible();
    await expectSameEnd(today, canvas.getByText("Yesterday"));
    // The focused row shows its actions, and its title makes room for them.
    await expectRowActions(canvasElement, canvas.getByText("API design"));
  },
};
/** A title longer than the row ends before the actions that appear over the row's end. */
export const LongTitle: Story = {
  args: {
    ...Default.args,
    threads: [{ id: "long", title: "Investigate the intermittent deployment failure", time: "Today" }],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /^Investigate/ }));
    await expectRowActions(canvasElement, canvas.getByText(/^Investigate/));
  },
};
export const LightTheme: Story = { ...Default, globals: { theme: "light" }, play: Default.play };
export const DarkTheme: Story = { ...Default, globals: { theme: "dark" }, play: Default.play };
export const ReadOnly: Story = {
  args: { threads: Default.args?.threads, activeIndex: 0 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("API design")).toBeVisible();
    await expect(canvas.getByText("unread")).toBeInTheDocument();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
export const RenameOnly: Story = {
  args: { ...ReadOnly.args, onRename: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Rename API design" }));
    await expect(args.onRename).toHaveBeenCalledWith(1);
  },
};
export const DeleteOnly: Story = {
  args: { ...ReadOnly.args, onDelete: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Delete API design" }));
    await expect(args.onDelete).toHaveBeenCalledWith(1);
  },
};
export const ActionsWithoutSelection: Story = {
  args: { ...RenameOnly.args, onDelete: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const menu = canvas.queryByRole("button", { name: "Actions for Workspace review" });
    if (menu) {
      await expectInOrder(canvas.getByText("Workspace review"), menu);
      await userEvent.click(menu);
      const page = within(canvasElement.ownerDocument.body);
      await userEvent.click(await page.findByRole("menuitem", { name: "Delete" }));
      await expect(args.onDelete).toHaveBeenCalledWith(0);
      return;
    }
    const remove = canvas.getByRole("button", { name: "Delete Workspace review" });
    await userEvent.click(remove);
    await expect(args.onDelete).toHaveBeenCalledWith(0);
    await expectInOrder(
      canvas.getByText("Workspace review"),
      canvas.getByText("Today"),
      canvas.getByRole("button", { name: "Rename Workspace review" }),
      remove,
    );
  },
};
export const SelectWithRename: Story = {
  args: { ...RenameOnly.args, onActiveIndexChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /^API design/ }));
    await expect(args.onActiveIndexChange).toHaveBeenCalledWith(1);
    await userEvent.click(canvas.getByRole("button", { name: "Rename API design" }));
    await expect(args.onRename).toHaveBeenCalledWith(1);
  },
};

/**
 * In a narrow column the date moves under the title and both actions share one menu, so the title keeps most of the
 * row.
 */
export const NarrowColumn: Story = {
  args: { threads: Default.args?.threads, activeIndex: 0, onRename: fn(), onDelete: fn() },
  decorators: [
    (Story) => (
      <div className="w-[280px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByTestId("ThreadList").getBoundingClientRect();
    for (const name of ["Workspace review", "API design"]) {
      const title = canvas.getByText(name);
      await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);
      await expect(title.getBoundingClientRect().width).toBeGreaterThan(list.width * 0.6);
    }
    const date = canvas.getByText("Yesterday").getBoundingClientRect();
    await expect(date.top).toBeGreaterThanOrEqual(canvas.getByText("API design").getBoundingClientRect().bottom - 1);

    await expect(canvas.queryByRole("button", { name: "Rename API design" })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Actions for API design" }));
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByRole("menuitem", { name: "Rename" }));
    await expect(args.onRename).toHaveBeenCalledWith(1);
  },
};
/** On a phone, a title too long for the row still gets most of it. */
export const PhoneWidth: Story = {
  args: { ...LongTitle.args, onActiveIndexChange: undefined },
  globals: { density: "touch" },
  decorators: [
    (Story) => (
      <div className="w-[342px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByText(/^Investigate/).getBoundingClientRect();
    await expect(title.width).toBeGreaterThan(canvas.getByTestId("ThreadList").getBoundingClientRect().width * 0.6);
    await expectInOrder(canvas.getByText(/^Investigate/), canvas.getByRole("button", { name: /^Actions for/ }));
  },
};
/** A selectable row in the same column: its menu shows on hover and focus, and the title makes room for it. */
export const NarrowSelectable: Story = {
  ...NarrowColumn,
  args: { ...LongTitle.args },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /^Investigate/ }));
    const menu = canvas.getByRole("button", { name: /^Actions for/ });
    await expectInOrder(canvas.getByText(/^Investigate/), menu);
    await userEvent.click(menu);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("menuitem", { name: "Delete" }));
    await expect(args.onDelete).toHaveBeenCalledWith(0);
  },
};
