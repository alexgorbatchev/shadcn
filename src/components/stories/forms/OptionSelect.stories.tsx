import { CheckIcon, SaveIcon } from "lucide-react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useId, useState } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../Button";
import { OptionSelect } from "../../OptionSelect";

const onValueChange = fn();
const options = [
  { value: "", label: "Not set" },
  { value: "bun", label: "Bun" },
  { value: "node", label: "Node.js" },
  { value: "deno", label: "Deno", disabled: true },
];

const meta: Meta<typeof OptionSelect> = {
  title: "@alexgorbatchev/shadcn/components/forms/OptionSelect",
  component: OptionSelect,
  tags: ["autodocs", "test"],
  args: { options, defaultValue: "bun", "aria-label": "Runtime", onValueChange },
};

export default meta;

type Story = StoryObj<typeof OptionSelect>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("combobox", { name: "Runtime" });
    await expect(trigger).toHaveTextContent("Bun");
    await userEvent.click(trigger);
    await expect(await body.findByRole("option", { name: "Deno" })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(await body.findByRole("option", { name: "Node.js" }));
    await waitFor(() => expect(trigger).toHaveTextContent("Node.js"));
    await expect(onValueChange).toHaveBeenCalledWith("node");
  },
};

export const EmptyStringIsAnOption: Story = {
  args: { defaultValue: "" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("combobox", { name: "Runtime" });
    await expect(trigger).toHaveTextContent("Not set");
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("option", { name: "Bun" }));
    await waitFor(() => expect(trigger).toHaveTextContent("Bun"));
    await waitFor(() => expect(body.queryByRole("listbox")).not.toBeInTheDocument());
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("option", { name: "Not set" }));
    await waitFor(() => expect(trigger).toHaveTextContent("Not set"));
    await expect(onValueChange).toHaveBeenLastCalledWith("");
  },
};

export const Placeholder: Story = {
  args: { defaultValue: undefined, options: options.slice(1), placeholder: "Pick a runtime" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("combobox", { name: "Runtime" })).toHaveTextContent("Pick a runtime");
  },
};

export const Invalid: Story = {
  args: { "aria-invalid": true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("combobox", { name: "Runtime" })).toBeInvalid();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("combobox", { name: "Runtime" })).toBeDisabled();
  },
};

export const DescribedTrigger: Story = {
  render: function DescribedTrigger(args) {
    const descriptionId = useId();
    return (
      <>
        <OptionSelect {...args} aria-describedby={descriptionId} />
        <p id={descriptionId}>Choose the runtime used for this project.</p>
      </>
    );
  },
  async play({ canvasElement }) {
    const trigger = within(canvasElement).getByRole("combobox", { name: "Runtime" });
    await expect(trigger).toHaveAccessibleDescription("Choose the runtime used for this project.");
    await userEvent.click(trigger);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("option", { name: "Node.js" }));
    await expect(trigger).toHaveTextContent("Node.js");
    await expect(trigger).toHaveAccessibleDescription("Choose the runtime used for this project.");
  },
};

function ControlledExample() {
  const [value, setValue] = useState("bun");
  return (
    <div className="flex flex-col items-start gap-3">
      <OptionSelect aria-label="Runtime" options={options} value={value} onValueChange={setValue} />
      <Button onClick={() => setValue("node")}>
        <CheckIcon aria-hidden="true" data-icon="inline-start" />
        Use Node.js
      </Button>
    </div>
  );
}

export const Controlled: Story = {
  render: () => <ControlledExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox", { name: "Runtime" });
    const action = canvas.getByRole("button", { name: "Use Node.js" });
    trigger.focus();
    await userEvent.tab();
    await expect(action).toHaveFocus();
    await expect(action.getBoundingClientRect().top).toBeGreaterThan(trigger.getBoundingClientRect().bottom + 4);
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveTextContent("Node.js");
  },
};

const onSubmit = fn();

export const SubmitsWithAForm: Story = {
  render: (args) => (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(new FormData(event.currentTarget).get("runtime"));
      }}
    >
      <OptionSelect {...args} name="runtime" />
      <Button type="submit">
        <SaveIcon aria-hidden="true" data-icon="inline-start" />
        Save
      </Button>
    </form>
  ),
  args: { defaultValue: "" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const save = canvas.getByRole("button", { name: "Save" });
    const trigger = canvas.getByRole("combobox", { name: "Runtime" });
    await expect(save.getBoundingClientRect().top).toBeGreaterThan(trigger.getBoundingClientRect().bottom + 4);
    await userEvent.click(save);
    await expect(onSubmit).toHaveBeenLastCalledWith("");
    await userEvent.click(canvas.getByRole("combobox", { name: "Runtime" }));
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("option", { name: "Bun" }));
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(onSubmit).toHaveBeenLastCalledWith("bun");
  },
};

export const FullWidth: Story = {
  args: { width: "full" },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("combobox", { name: "Runtime" });
    await expect(trigger.getBoundingClientRect().width).toEqual(384);
  },
};

const longLabel = "Invite only: new users join through an account invitation";
/** A value longer than its trigger ends in an ellipsis, and the chevron stays visible. */
export const LongValue: Story = {
  args: { width: "full", options: [{ value: "invite", label: longLabel }], defaultValue: "invite" },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("combobox", { name: "Runtime" });
    const frame = trigger.getBoundingClientRect();
    const text = within(trigger).getByText(longLabel);
    await expect(text.getBoundingClientRect().right).toBeLessThan(frame.right);
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
    await expect(trigger.querySelector("svg")!.getBoundingClientRect().right).toBeLessThan(frame.right);
  },
};
/** A trigger sized to its value never grows past its container. */
export const LongValueFit: Story = { ...LongValue, args: { ...LongValue.args, width: "fit" } };
