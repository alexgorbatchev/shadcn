import { SubmissionResult } from "./helpers";
import { RotateCcwIcon, SaveIcon, SendIcon } from "lucide-react";
import { useId, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "../../Textarea";
import { Field, FieldGroup, FieldLabel, FieldDescription, FieldError } from "../../Field";
import { Button } from "../../Button";
import { Input } from "../../Input";
import { expect, fn, within } from "storybook/test";

const meta: Meta<typeof Textarea> = {
  title: "@alexgorbatchev/shadcn/components/forms/Textarea",
  component: Textarea,
  tags: ["autodocs", "test"],
  args: { placeholder: "Describe your project", onChange: fn() },
  render: (args) => {
    const storyId = useId();
    return (
      <Field data-invalid={args["aria-invalid"]} data-disabled={args.disabled}>
        <FieldLabel htmlFor={`${storyId}-textarea-demo`}>Description</FieldLabel>
        <Textarea
          id={`${storyId}-textarea-demo`}
          aria-describedby={`${storyId}-textarea-help`}
          aria-errormessage={args["aria-invalid"] ? `${storyId}-textarea-error` : undefined}
          {...args}
        />
        <FieldDescription id={`${storyId}-textarea-help`}>Optional notes for your team.</FieldDescription>
        {args["aria-invalid"] && <FieldError id={`${storyId}-textarea-error`}>Check this value.</FieldError>}
      </Field>
    );
  },
};
export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Description" });
    await userEvent.click(canvas.getByText("Description"));
    await expect(input).toHaveFocus();
    await expect(input).toHaveAccessibleDescription("Optional notes for your team.");
    await userEvent.type(input, "First line{Enter}Second line");
    await expect(input).toHaveValue("First line\nSecond line");
    await expect(args.onChange).toHaveBeenCalled();
  },
};
export const Filled: Story = {
  args: { defaultValue: "Build a shared design system." },
  play: async ({ canvasElement, userEvent }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    await expect(input).toHaveValue("Build a shared design system.");
    await userEvent.clear(input);
    await userEvent.type(input, "Updated description");
    await expect(input).toHaveValue("Updated description");
  },
};
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, userEvent, args }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    await expect(input).toBeDisabled();
    await userEvent.type(input, "ignored");
    await expect(input).toHaveValue("");
    await expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.tab();
    await expect(input).not.toHaveFocus();
  },
};
export const Invalid: Story = {
  ...Default,
  args: { "aria-invalid": true },
  play: async (context) => {
    await Default.play?.(context);
    const canvas = within(context.canvasElement);
    await expect(canvas.getByRole("textbox", { name: "Description" })).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByRole("alert")).toHaveTextContent("Check this value.");
    await expect(canvas.getByRole("textbox", { name: "Description" })).toHaveAccessibleErrorMessage(
      "Check this value.",
    );
  },
};
export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: "Read only value" },
  play: async ({ canvasElement, userEvent, args }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    await userEvent.type(input, "ignored");
    await expect(input).toHaveValue("Read only value");
    await expect(input).toHaveFocus();
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};
export const MultipleRows: Story = {
  args: { rows: 5, defaultValue: "First line\nSecond line\nThird line" },
  play: async ({ canvasElement, userEvent }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    await expect(input).toHaveValue("First line\nSecond line\nThird line");
    await userEvent.click(input);
    await userEvent.keyboard("{Control>}{End}{/Control}{Enter}Fourth line");
    await expect(input).toHaveValue("First line\nSecond line\nThird line\nFourth line");
  },
};
export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState("");
    return (
      <Field>
        <Textarea
          {...args}
          aria-label="Controlled description"
          value={value}
          onChange={(event) => setValue(event.currentTarget.value)}
        />
        <output aria-label="Current description">{value}</output>
      </Field>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox", { name: "Controlled description" }), "Project notes");
    await expect(canvas.getByRole("status", { name: "Current description" })).toHaveTextContent("Project notes");
  },
};
export const AutoSize: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    const initialHeight = input.getBoundingClientRect().height;
    await userEvent.type(
      input,
      "One{Enter}Two{Enter}Three{Enter}Four{Enter}Five{Enter}Six{Enter}Seven{Enter}Eight{Enter}Nine{Enter}Ten",
    );
    await expect(input.getBoundingClientRect().height).toBeGreaterThan(initialHeight);
    await userEvent.clear(input);
    await expect(input.getBoundingClientRect().height).toBe(initialHeight);
  },
};
export const NativeRef: Story = {
  args: { ref: fn() },
  play: async ({ canvasElement, args }) => {
    await expect(args.ref).toHaveBeenCalledWith(within(canvasElement).getByRole("textbox", { name: "Description" }));
  },
};
export const MaxLength: Story = {
  args: { maxLength: 5 },
  play: async ({ canvasElement, userEvent }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    await userEvent.type(input, "123456789");
    await expect(input).toHaveValue("12345");
  },
};
export const RightToLeft: Story = {
  ...Default,
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
  play: async (context) => {
    const description = within(context.canvasElement).getByText("Optional notes for your team.");
    const range = document.createRange();
    range.selectNodeContents(description);
    await expect(range.getBoundingClientRect().right).toBeCloseTo(description.getBoundingClientRect().right, 1);
    await Default.play?.(context);
  },
};
const messageLabels = {
  ltr: {
    form: "Message form",
    field: "Message",
    description: "Share an update with your team.",
    send: "Send message",
    sent: "Sent message",
    sample: ["First line", "Second line"],
  },
  rtl: {
    form: "نموذج الرسالة",
    field: "الرسالة",
    description: "شارك تحديثًا مع فريقك.",
    send: "إرسال الرسالة",
    sent: "الرسالة المرسلة",
    sample: ["السطر الأول", "السطر الثاني"],
  },
};

export const WithSubmitButton: Story = {
  render: function Render(args) {
    const id = useId();
    const [message, setMessage] = useState("");
    const isRtl = args.dir === "rtl";
    const labels = messageLabels[isRtl ? "rtl" : "ltr"];
    return (
      <form
        aria-label={labels.form}
        dir={isRtl ? "rtl" : "ltr"}
        lang={isRtl ? "ar" : undefined}
        className="w-full max-w-80"
        onSubmit={(event) => {
          event.preventDefault();
          setMessage(String(new FormData(event.currentTarget).get("message")));
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-message`}>{labels.field}</FieldLabel>
            <Textarea
              {...args}
              id={`${id}-message`}
              name="message"
              dir="auto"
              required
              aria-describedby={`${id}-help`}
            />
            <FieldDescription id={`${id}-help`}>{labels.description}</FieldDescription>
          </Field>
          <div>
            <Button type="submit">
              <SendIcon aria-hidden="true" data-icon="inline-start" />
              {labels.send}
            </Button>
          </div>
          <SubmissionResult label={labels.sent} value={message} format="text" />
        </FieldGroup>
      </form>
    );
  },
  play: async ({ canvasElement, args, userEvent }) => {
    const canvas = within(canvasElement);
    const labels = messageLabels[args.dir === "rtl" ? "rtl" : "ltr"];
    const input = canvas.getByRole("textbox", { name: labels.field }) as HTMLTextAreaElement;
    const send = canvas.getByRole("button", { name: labels.send });
    const output = canvas.getByRole("status", { name: labels.sent });
    await userEvent.click(send);
    await expect(input.checkValidity()).toBe(false);
    await expect(output).toBeEmptyDOMElement();
    await userEvent.type(input, labels.sample.join("{Enter}"));
    await userEvent.tab();
    await expect(send).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const message = output.querySelector("[dir=auto]")!;
    await expect(message.textContent).toBe(labels.sample.join("\n"));
    await expect(getComputedStyle(message).whiteSpace).toBe("pre-wrap");
    await expect(input).toHaveAccessibleDescription(labels.description);
  },
};
export const RightToLeftSubmitButton: Story = {
  ...WithSubmitButton,
  args: { dir: "rtl" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
export const FormSubmissionAndReset: Story = {
  render: function Render(args) {
    const [result, setResult] = useState("");
    const id = useId();
    return (
      <form
        aria-label="Notes form"
        className="w-full max-w-md"
        onReset={() => setResult("")}
        onSubmit={(event) => {
          event.preventDefault();
          setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={id}>Project notes</FieldLabel>
            <Textarea {...args} id={id} name="notes" defaultValue="Initial notes" required />
          </Field>
          <Field>
            <FieldLabel htmlFor={id + "-disabled"}>Disabled notes</FieldLabel>
            <Textarea id={id + "-disabled"} name="omitted" disabled defaultValue="hidden" />
          </Field>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit">
              <SaveIcon aria-hidden="true" data-icon="inline-start" />
              Save notes
            </Button>
            <Button type="reset" variant="outline">
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
              Reset notes
            </Button>
          </div>
          <SubmissionResult label="Saved notes" value={result} />
        </FieldGroup>
      </form>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Project notes" }) as HTMLTextAreaElement;
    await userEvent.clear(input);
    await expect(input.checkValidity()).toBe(false);
    await userEvent.type(input, "Updated notes");
    await userEvent.click(canvas.getByRole("button", { name: "Save notes" }));
    await expect(canvas.getByRole("status", { name: "Saved notes" })).toHaveTextContent('{"notes":"Updated notes"}');
    await userEvent.click(canvas.getByRole("button", { name: "Reset notes" }));
    await expect(input).toHaveValue("Initial notes");
    await expect(canvas.getByRole("status", { name: "Saved notes" })).toBeEmptyDOMElement();
    await expect(input.checkValidity()).toBe(true);
  },
};

/** A bounded textarea grows with its content up to 18rem, then scrolls, so a long paste keeps later controls in view. */
export const Bounded: Story = {
  args: { bounded: true, defaultValue: Array.from({ length: 60 }, (_, line) => `Line ${line + 1}`).join("\n") },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    await expect(input.getBoundingClientRect().height).toBeLessThanOrEqual(18 * rem + 1);
    await expect(input.scrollHeight).toBeGreaterThan(input.clientHeight);
    await expect(getComputedStyle(input).overflowY).toBe("auto");
  },
};

/** Without bounded, the textarea keeps growing with its content. */
export const Unbounded: Story = {
  args: { defaultValue: Array.from({ length: 60 }, (_, line) => `Line ${line + 1}`).join("\n") },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox", { name: "Description" });
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    await expect(input.getBoundingClientRect().height).toBeGreaterThan(18 * rem);
  },
};

/** A field that starts one line tall, as tall as an input, and grows as text is typed. */
export const StartsOneLine: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-2">
      <Input aria-label="Reference input" />
      <Textarea aria-label="Note" startHeight="line" placeholder="Notes…" />
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const note = canvas.getByRole("textbox", { name: "Note" });
    const input = canvas.getByRole("textbox", { name: "Reference input" });
    await expect(note.getBoundingClientRect().height).toBe(input.getBoundingClientRect().height);
    await userEvent.type(note, "A first line that runs long enough to wrap onto a second line in this narrow field.");
    await expect(note.getBoundingClientRect().height).toBeGreaterThan(input.getBoundingClientRect().height);
  },
};
