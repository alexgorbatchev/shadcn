import { useState } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { MermaidDiagram } from "../../../../assistant-ui/elements/MermaidDiagram.js";
import { PortalProvider } from "../../../../PortalProvider.js";
import { expectInside } from "../geometry.js";
const meta: Meta<typeof MermaidDiagram> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/MermaidDiagram",
  component: MermaidDiagram,
  tags: ["autodocs", "test"],
  args: { code: "graph LR\n  A[Read] --> B[Build]\n  B --> C[Verify]" },
};
export default meta;
type Story = StoryObj<typeof MermaidDiagram>;
export const ExpandAndZoom: Story = {
  render: function Render(args) {
    const [container, setContainer] = useState<HTMLElement | null>(null);
    return (
      <section aria-label="Diagram portal" ref={setContainer}>
        <PortalProvider container={container}>
          <MermaidDiagram {...args} />
        </PortalProvider>
      </section>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Expand diagram" });
    await expectInside(trigger, canvas.getByTestId("MermaidDiagram"));
    await userEvent.click(trigger);
    const dialog = await within(canvas.getByRole("region", { name: "Diagram portal" })).findByRole("dialog", {
      name: "Diagram",
    });
    const controls = within(dialog);
    const zoom = controls.getByRole("status", { name: "Zoom level" });
    const fit = controls.getByRole("button", { name: "Fit" });
    await waitFor(() => expect(zoom.textContent).toMatch(/%/));
    const openingZoom = zoom.textContent;
    await expect(fit).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(controls.getByRole("button", { name: "Zoom in" }));
    await expect(zoom).not.toHaveTextContent(openingZoom ?? "");
    const zoomed = zoom.textContent;
    await userEvent.click(controls.getByRole("region", { name: /Diagram.*%/ }));
    await userEvent.keyboard("=");
    await expect(zoom).not.toHaveTextContent(zoomed ?? "");
    await userEvent.click(fit);
    await expect(zoom).toHaveTextContent(openingZoom ?? "");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
export const Streaming: Story = {
  args: { streaming: true, code: "graph LR\n A -->" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("status", { name: "Rendering diagram" })).toBeVisible();
    await expect(within(canvasElement).queryByRole("button")).not.toBeInTheDocument();
  },
};
export const Invalid: Story = {
  args: { code: "graph LR\n A -->" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("diagram could not be rendered")).toBeVisible();
    await expect(within(canvasElement).queryByRole("button")).not.toBeInTheDocument();
  },
};
