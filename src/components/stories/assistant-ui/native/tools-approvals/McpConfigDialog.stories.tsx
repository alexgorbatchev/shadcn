import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { McpConfigDialog } from "../../../../assistant-ui/native/McpConfigDialog.js";
import { NativeRuntimeFixture } from "../helpers.js";
import { fixture_mcpConfig } from "../fixtures/mcp.js";
import { chooseOption } from "../../../helpers";
const meta: Meta<typeof McpConfigDialog> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/tools-approvals/McpConfigDialog",
  component: McpConfigDialog,
  tags: ["test"],
  render: (args) => (
    <NativeRuntimeFixture config={fixture_mcpConfig}>
      <McpConfigDialog {...args} />
    </NativeRuntimeFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof McpConfigDialog>;

/** Expects an element to sit below one control and above the next. */
async function expectBetween(element: Element, above: Element, below: Element): Promise<void> {
  const box = element.getBoundingClientRect();
  await expect(box.top).toBeGreaterThanOrEqual(above.getBoundingClientRect().bottom);
  await expect(box.bottom).toBeLessThanOrEqual(below.getBoundingClientRect().top);
}

export const CancelForm: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "MCP servers" }));
    const dialog = await canvas.findByRole("dialog", { name: "MCP servers" });
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Add server" }));
    await expect(canvas.getByRole("textbox", { name: "Name" })).toBeVisible();
    const form = within(dialog);
    await expect(form.queryByRole("button", { name: "Close form" })).not.toBeInTheDocument();
    await userEvent.click(form.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(canvas.queryByRole("textbox", { name: "Name" })).not.toBeInTheDocument());
    await waitFor(() => expect(canvas.getByRole("button", { name: "Add server" })).toHaveFocus());
    await expect(dialog).toBeVisible();
    await userEvent.click(form.getByRole("button", { name: "Close", exact: true }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
export const AuthFields: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "MCP servers" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Add server" }));
    await expect(canvas.getByRole("combobox", { name: "Auth" })).toHaveTextContent("OAuth");
    await waitFor(() => expect(canvas.getByRole("textbox", { name: "OAuth scopes (optional)" })).toBeVisible());
    await chooseOption(canvas.getByRole("combobox", { name: "Auth" }), "Bearer token");
    await expect(canvas.getByLabelText("Bearer token")).toBeVisible();
    await expect(canvas.queryByLabelText(/OAuth scopes/)).not.toBeInTheDocument();
    await chooseOption(canvas.getByRole("combobox", { name: "Auth" }), "None");
    await expect(canvas.queryByLabelText("Bearer token")).not.toBeInTheDocument();
  },
};
export const Validation: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "MCP servers" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Add server" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add server" }));
    const name = canvas.getByRole("textbox", { name: "Name" });
    const url = canvas.getByRole("textbox", { name: "URL" });
    const nameError = await canvas.findByRole("alert");
    await expect(nameError).toHaveTextContent("Name is required");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription("Name is required");
    await expectBetween(nameError, name, url);

    await userEvent.type(name, "Local inspection");
    await userEvent.type(url, "http://example.com/mcp");
    await userEvent.click(canvas.getByRole("button", { name: "Add server" }));
    await waitFor(() => expect(url).toHaveAttribute("aria-invalid", "true"));
    const urlError = canvas.getByRole("alert");
    await expect(url).toHaveAccessibleDescription(urlError.textContent ?? "");
    await expectBetween(urlError, url, canvas.getByRole("combobox", { name: "Auth" }));
    await expect(name).not.toHaveAttribute("aria-invalid", "true");
    await expect(canvas.queryByText("Connectors")).not.toBeInTheDocument();
  },
};
export const AddAndRemove: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "MCP servers" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Add server" }));
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "Name" });
      await userEvent.clear(input);
      await userEvent.type(input, "Local inspection");
    }
    {
      const input = await within(canvasElement.ownerDocument.body).findByRole("textbox", { name: "URL" });
      await userEvent.clear(input);
      await userEvent.type(input, "https://example.com/mcp");
    }
    await chooseOption(canvas.getByRole("combobox", { name: "Auth" }), "None");
    await userEvent.click(canvas.getByRole("button", { name: "Add server" }));
    await expect(await canvas.findByText("Local inspection")).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("button", { name: "Add server" })).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(canvas.queryByText("Local inspection")).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Add server" })).toHaveFocus();
  },
};
