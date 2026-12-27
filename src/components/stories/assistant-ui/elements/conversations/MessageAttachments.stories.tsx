import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import image from "../fixtures/sample.svg?url";
import { MessageAttachments } from "../../../../assistant-ui/elements/MessageAttachments.js";
import { expectCentredOn, expectInOrder, expectInside, expectSameStart } from "../geometry.js";
const meta: Meta<typeof MessageAttachments> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessageAttachments",
  component: MessageAttachments,
  tags: ["autodocs", "test"],
  args: {
    attachments: [
      { id: "image", name: "Preview", size: "1 KB", kind: "image", image },
      { id: "document", name: "Report.pdf", size: "12 KB", kind: "document", pages: 3 },
      { id: "file", name: "Archive.zip", size: "4 KB", kind: "file" },
    ],
    onOpen: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof MessageAttachments>;
export const Open: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /Report.pdf/ }));
    await expect(args.onOpen).toHaveBeenCalledWith("document");
    await userEvent.click(canvas.getByRole("button", { name: /Preview/ }));
    await expect(args.onOpen).toHaveBeenLastCalledWith("image");
    await expect(canvas.getByText("12 KB · 3 pages")).toBeVisible();
    for (const [name, size] of [
      ["Preview", "1 KB"],
      ["Report.pdf", "12 KB · 3 pages"],
      ["Archive.zip", "4 KB"],
    ] as const) {
      const row = canvas.getByRole("button", { name: new RegExp(name) });
      await expectInside(canvas.getByText(name), row);
      await expectInside(canvas.getByText(size), row);
      const open = Array.from(row.querySelectorAll("svg")).at(-1)!;
      await expectInOrder(canvas.getByText(name), open);
      await expectInside(open, row);
      await expectCentredOn(open, canvas.getByText(name));
    }
    await expectInside(canvasElement.querySelector("img")!, canvas.getByRole("button", { name: /Preview/ }));
    await expectSameStart(...["Preview", "Report.pdf", "Archive.zip"].map((name) => canvas.getByText(name)));
    const report = canvas.getByRole("button", { name: /Report.pdf/ });
    await expectCentredOn(report.querySelector("svg")!, canvas.getByText("Report.pdf"));
  },
};
export const ReadOnly: Story = {
  args: { onOpen: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await waitFor(() => expect(canvas.getByText("Archive.zip")).toBeVisible());
    await expectSameStart(...["Preview", "Report.pdf", "Archive.zip"].map((name) => canvas.getByText(name)));
  },
};
export const Empty: Story = {
  args: { attachments: [] },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("button")).not.toBeInTheDocument();
  },
};
