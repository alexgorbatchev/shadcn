import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, waitFor, within } from "storybook/test";
import { AccountMenu } from "../../AccountMenu";
const meta: Meta<typeof AccountMenu> = {
  title: "@alexgorbatchev/shadcn/components/navigation/AccountMenu",
  component: AccountMenu,
  tags: ["autodocs", "test"],
  args: { name: "Alex", email: "alex@example.com", onAction: fn() },
};
export default meta;
type Story = StoryObj<typeof AccountMenu>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Account menu for Alex" });
    for (const [name, action] of [
      ["Profile", "profile"],
      ["Settings", "settings"],
      ["Sign out", "sign-out"],
    ] as const) {
      await userEvent.click(trigger);
      const menu = await page.findByRole("menu");
      await userEvent.click(within(menu).getByRole("menuitem", { name }));
      await expect(args.onAction).toHaveBeenLastCalledWith(action);
      // The menu can still contain clickable items during its exit transition.
      await waitFor(() => expect(menu).not.toBeInTheDocument());
    }
    await expect(args.onAction).toHaveBeenCalledTimes(3);
  },
};
/** The avatar stays inside the button at every density, clear of its border. */
export const Densities: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-2">
      <AccountMenu {...args} name="Alex" density="compact" />
      <AccountMenu {...args} name="Blair" density="comfortable" />
      <AccountMenu {...args} name="Casey" density="touch" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const button of within(canvasElement).getAllByRole("button")) {
      const avatar = button.querySelector("[data-slot=avatar]")!.getBoundingClientRect();
      const frame = button.getBoundingClientRect();
      await expect(avatar.top - frame.top).toBeGreaterThanOrEqual(2);
      await expect(frame.bottom - avatar.bottom).toBeGreaterThanOrEqual(2);
      await expect(avatar.top - frame.top).toBeCloseTo(frame.bottom - avatar.bottom, 0);
    }
  },
};
export const FullName: Story = {
  args: { name: "Alex Morgan" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("AM")).toBeVisible();
  },
};
export const NameOnly: Story = {
  args: { email: undefined },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Account menu for Alex" }));
    await waitFor(() =>
      expect(within(canvasElement.ownerDocument.body).getByRole("menuitem", { name: "Profile" })).toBeVisible(),
    );
  },
};
