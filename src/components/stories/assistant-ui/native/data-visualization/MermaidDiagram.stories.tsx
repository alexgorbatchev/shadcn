import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { MermaidDiagram } from "../../../../assistant-ui/native/MermaidDiagram.js";
import { NativeMarkdownFixture } from "../helpers.js";
const meta: Meta<typeof MermaidDiagram> = {
  component: MermaidDiagram,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/data-visualization/MermaidDiagram",
  tags: ["autodocs", "test"],
  render: () => (
    <NativeMarkdownFixture
      text={"```mermaid\ngraph LR\n A[Read] --> B[Verify]\n```"}
      components={{ SyntaxHighlighter: MermaidDiagram }}
    />
  ),
};
export default meta;
type Story = StoryObj<typeof MermaidDiagram>;
export const NativeMarkdownDiagram: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = await canvas.findByRole("button", { name: "Expand diagram" });
    const copy = canvas.getByRole("button", { name: "Copy" });
    await userEvent.tab();
    await expect(copy).toHaveFocus();
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.hover(copy);
    const tooltip = () => canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"][data-open]');
    await waitFor(async () => {
      const popup = tooltip();
      await expect(popup).toHaveTextContent("Copy");
      await expect(popup!.getBoundingClientRect().right).toBeLessThan(trigger.getBoundingClientRect().left - 2);
    });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tooltip()).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const dialog = await canvas.findByRole("dialog", { name: "Diagram" });
    const zoom = within(dialog).getByRole("status", { name: "Zoom level" });
    await waitFor(() => expect(zoom.textContent).toMatch(/%/));
    const openingZoom = zoom.textContent;
    await userEvent.click(within(dialog).getByRole("button", { name: "Zoom in" }));
    await expect(zoom).not.toHaveTextContent(openingZoom ?? "");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
