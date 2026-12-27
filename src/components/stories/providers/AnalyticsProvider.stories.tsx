import { CheckIcon, PlayIcon } from "lucide-react";
import { useId } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";
import { AnalyticsProvider, AnalyticsScope } from "../../analytics/index.js";
import { Button } from "../../Button.js";
import { Input } from "../../Input.js";
import { Field, FieldLabel } from "../../Field.js";

const meta: Meta<typeof AnalyticsProvider> = {
  title: "@alexgorbatchev/shadcn/components/providers/AnalyticsProvider",
  component: AnalyticsProvider,
  tags: ["autodocs", "test"],
  args: { transport: { track: fn() }, enabled: true },
  render: (args) => {
    const inputId = useId();
    return (
      <AnalyticsProvider {...args}>
        <AnalyticsScope name="preferences" properties={{ surface: "settings" }}>
          <div className="grid max-w-sm gap-3">
            <Field>
              <FieldLabel htmlFor={inputId}>Display name</FieldLabel>
              <Input id={inputId} analytics={{ id: "display-name" }} />
            </Field>
            <Button analytics={{ id: "save-preferences" }}>
              <CheckIcon data-icon="inline-start" />
              Save preferences
            </Button>
            <Button analytics={false} variant="outline">
              <PlayIcon data-icon="inline-start" />
              Untracked action
            </Button>
          </div>
        </AnalyticsScope>
      </AnalyticsProvider>
    );
  },
};
export default meta;
type Story = StoryObj<typeof AnalyticsProvider>;

export const ConfigurableTransport: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save preferences" }));
    await expect(args.transport.track).toHaveBeenCalledWith({
      schemaVersion: 1,
      name: "ui.activate",
      component: "Button",
      id: "save-preferences",
      scope: ["preferences"],
      properties: { surface: "settings" },
    });
    await userEvent.click(canvas.getByRole("button", { name: "Untracked action" }));
    await expect(args.transport.track).toHaveBeenCalledTimes(1);
  },
};
export const Disabled: Story = {
  args: { enabled: false, transport: { track: fn() } },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Save preferences" }));
    await expect(args.transport.track).not.toHaveBeenCalled();
  },
};
