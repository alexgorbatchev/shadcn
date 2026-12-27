import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, within } from "storybook/test";
import { ConnectionStatus } from "../../ConnectionStatus";

const meta: Meta<typeof ConnectionStatus> = {
  title: "@alexgorbatchev/shadcn/components/feedback/ConnectionStatus",
  component: ConnectionStatus,
  tags: ["autodocs", "test"],
  args: { state: "open" },
  argTypes: {
    state: { control: "select", options: ["idle", "connecting", "open", "reconnecting", "ended"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "ConnectionStatus says whether live updates are arriving. Pass the `state` that `useReconnectingStream` from `@alexgorbatchev/shadcn/reconnecting-stream` returns, and its `retry` as `onRetry` to offer an immediate attempt while the connection is down. `labels` replaces the wording of any state. Changes are announced politely.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof ConnectionStatus>;

export const States: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <ConnectionStatus state="idle" />
      <ConnectionStatus state="connecting" />
      <ConnectionStatus state="open" />
      <ConnectionStatus state="reconnecting" />
      <ConnectionStatus state="ended" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const statuses = within(canvasElement).getAllByRole("status");
    await expect(statuses.map((status) => status.textContent)).toEqual([
      "Not connected",
      "Connecting",
      "Connected",
      "Reconnecting",
      "Disconnected",
    ]);
    // Every state has an icon of its own shape, so the state does not depend on colour alone.
    for (const status of statuses) await expect(status.querySelector("svg")).toBeVisible();
  },
};

export const WithRetry: Story = {
  args: { state: "reconnecting", onRetry: fn() },
  play: async ({ args, canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Retry now" }));
    await expect(args.onRetry).toHaveBeenCalledOnce();
  },
};

export const RetryHiddenWhileConnected: Story = {
  args: { state: "open", onRetry: fn() },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("status")).toHaveTextContent("Connected");
    await expect(within(canvasElement).queryByRole("button")).toBeNull();
  },
};

export const CustomLabels: Story = {
  args: { state: "open", labels: { open: "Live" } },
  play: async ({ canvasElement }) => {
    const status = within(canvasElement).getByRole("status");
    await expect(status).toHaveTextContent("Live");
    // Text spacing around the badge would leave it off center beside buttons in a header.
    const badge = status.querySelector('[data-slot="badge"]');
    await expect(badge?.getBoundingClientRect().height).toBe(status.parentElement?.getBoundingClientRect().height);
  },
};
