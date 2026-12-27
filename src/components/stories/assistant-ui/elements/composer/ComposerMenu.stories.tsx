import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ListChecksIcon } from "lucide-react";
import { Composer } from "../../../../assistant-ui/elements/Composer.js";
import { ComposerBar } from "../../../../assistant-ui/elements/ComposerBar.js";
import { ComposerInput } from "../../../../assistant-ui/elements/ComposerInput.js";
import { ComposerMenu } from "../../../../assistant-ui/elements/ComposerMenu.js";
import { ComposerMenuItem } from "../../../../assistant-ui/elements/ComposerMenuItem.js";
import { ComposerCommandItem } from "../../../../assistant-ui/elements/ComposerCommandItem.js";
import { expectInside } from "../geometry.js";
const meta: Meta<typeof ComposerMenu> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerMenu",
  component: ComposerMenu,
  tags: ["autodocs", "test"],
  args: {
    open: true,
    children: (
      <ComposerCommandItem
        command={{ name: "review", description: "Review changes", icon: ListChecksIcon }}
        active={false}
      />
    ),
    onClick: fn(),
  },
  render: (args) => (
    <Composer>
      <ComposerMenu {...args} />
      <ComposerBar>
        <ComposerInput aria-label="Message" placeholder="Message" defaultValue={args.open ? "/rev" : ""} />
      </ComposerBar>
    </Composer>
  ),
};
export default meta;
type Story = StoryObj<typeof ComposerMenu>;

async function expectInViewport(element: HTMLElement): Promise<void> {
  const box = element.getBoundingClientRect();
  const { clientWidth, clientHeight } = element.ownerDocument.documentElement;
  await expect(box.height).toBeGreaterThan(0);
  await expect(box.top).toBeGreaterThanOrEqual(0);
  await expect(box.bottom).toBeLessThanOrEqual(clientHeight);
  await expect(box.left).toBeGreaterThanOrEqual(0);
  await expect(box.right).toBeLessThanOrEqual(clientWidth);
}

export const Open: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByRole("button", { name: "/review Review changes" });
    await waitFor(() => expectInViewport(item));
    const field = canvas.getByTestId("ComposerBar").getBoundingClientRect();
    const popup = canvas.getByTestId("ComposerMenu").getBoundingClientRect();
    await expect(popup.left).toBeCloseTo(field.left);
    await expect(popup.right).toBeCloseTo(field.right);
    await userEvent.click(item);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
export const Closed: Story = {
  args: { open: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("Review changes")).not.toBeVisible());
    await userEvent.click(canvas.getByRole("textbox", { name: "Message" }));
    await expect(canvas.getByRole("textbox", { name: "Message" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(canvas.getByText("Review changes")).not.toHaveFocus();
  },
};
export const EndAligned: Story = {
  args: { align: "end" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expectInViewport(canvas.getByRole("button", { name: "/review Review changes" })));
    const bounds = canvas.getByTestId("Composer").getBoundingClientRect();
    const menu = canvas.getByTestId("ComposerMenu").getBoundingClientRect();
    await expect(menu.left).toBeCloseTo(bounds.left);
    await expect(menu.right).toBeCloseTo(bounds.right);
  },
};
export const Scrollable: Story = {
  args: {
    children: Array.from({ length: 36 }, (_, index) => (
      <ComposerMenuItem key={index}>
        <ListChecksIcon aria-hidden="true" data-icon="inline-start" />
        Review change {index + 1}
      </ComposerMenuItem>
    )),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "Review change 1" });
    const last = canvas.getByRole("button", { name: "Review change 36" });
    const menu = canvas.getByTestId("ComposerMenu");
    await waitFor(() => expectInViewport(menu));
    await expectInside(first, menu);
    last.focus();
    await expect(last).toHaveFocus();
    await expectInside(last, menu);
    await expectInViewport(menu);
  },
};
