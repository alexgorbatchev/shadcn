import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { DocumentReference } from "../../../../assistant-ui/elements/DocumentReference.js";
import { expectInside, expectSameStart } from "../geometry.js";
const meta: Meta<typeof DocumentReference> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/DocumentReference",
  component: DocumentReference,
  tags: ["autodocs", "test"],
  args: {
    title: "Architecture",
    pages: 12,
    anchors: [
      { page: 3, quote: "Service boundary" },
      { page: 7, quote: "Deployment procedure" },
      { page: 7, quote: "Rollback procedure" },
    ],
    activePage: 7,
    onJump: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof DocumentReference>;
export const Jump: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /Service boundary/ }));
    await expect(args.onJump).toHaveBeenCalledWith(3);
    await expect(canvas.getByRole("button", { name: /Deployment procedure/ })).toHaveAttribute("aria-current", "page");
    await expect(canvas.getByRole("button", { name: /Rollback procedure/ })).not.toHaveAttribute("aria-current");
    const row = canvas.getByRole("button", { name: /Service boundary/ });
    await expectInside(canvas.getByText("p. 3"), row);
    await expectInside(canvas.getByText("Service boundary"), row);
    await expectSameStart(canvas.getByText("p. 3"), canvas.getByText("Service boundary"));
  },
};
export const ReadOnly: Story = {
  args: { onJump: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Service boundary")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    const current = canvas.getByText("Current page").closest('[aria-current="page"]');
    await expect(current).toHaveTextContent("p. 7Current pageDeployment procedure");
    await expect(canvas.getByText("Rollback procedure").closest("[aria-current]")).toBeNull();
  },
};
export const Empty: Story = {
  args: { anchors: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("12 pages · 0 cited")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
