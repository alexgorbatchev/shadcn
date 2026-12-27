import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, within } from "storybook/test";
import { CardTitle } from "../../Card";
import { Heading } from "../../Heading";

const meta: Meta<typeof Heading> = {
  title: "@alexgorbatchev/shadcn/components/data-display/Heading",
  component: Heading,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          'Heading renders `h1`–`h6` from the required `level` so the document outline stays correct, while `size` (sm, base, lg, xl, the sizes 2xl and 3xl for a page\'s own title, and `display` for the one large line of a landing page, which grows with the window) sets the visual size independently. Sizes default by level: 1 xl, 2 lg, 3 base, 4–6 sm. `truncate` keeps one line. An app gives every title its own typeface by setting `--ag-font-heading`. `tone="destructive"` colours a heading whose section needs attention, such as an unanswered required question after a failed submit; give it an accessible description too, because colour alone carries no meaning.',
      },
    },
  },
  args: { level: 2, children: "Upcoming" },
  argTypes: {
    level: { control: "select", options: [1, 2, 3, 4, 5, 6] },
    size: { control: "select", options: ["sm", "base", "lg", "xl", "2xl", "3xl", "display"] },
    tone: { control: "inline-radio", options: ["default", "destructive"] },
  },
};
export default meta;
type Story = StoryObj<typeof Heading>;

export const Levels: Story = {
  render: () => (
    <>
      <Heading level={1}>Page</Heading>
      <Heading level={2}>Section</Heading>
      <Heading level={3}>Group</Heading>
      <Heading level={4}>Detail</Heading>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView!;
    const sizes = ["Page", "Section", "Group", "Detail"].map((name, index) =>
      Number.parseFloat(view.getComputedStyle(canvas.getByRole("heading", { name, level: index + 1 })).fontSize),
    );
    await expect([...sizes].sort((a, b) => b - a)).toEqual(sizes);
    await expect(sizes[0]).toBeGreaterThan(sizes[3]!);
  },
};

export const SizeIndependentOfLevel: Story = {
  render: () => (
    <>
      <Heading level={1}>Default page</Heading>
      <Heading level={3} size="xl">
        Large group
      </Heading>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView!;
    const page = view.getComputedStyle(canvas.getByRole("heading", { name: "Default page", level: 1 }));
    const group = view.getComputedStyle(canvas.getByRole("heading", { name: "Large group", level: 3 }));
    await expect(group.fontSize).toBe(page.fontSize);
  },
};

export const DisplaySizes: Story = {
  render: () => (
    <>
      <Heading level={1} size="3xl">
        Page title
      </Heading>
      <Heading level={1} size="2xl">
        Smaller page title
      </Heading>
      <Heading level={1}>Default page</Heading>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView!;
    const size = (name: string) =>
      Number.parseFloat(view.getComputedStyle(canvas.getByRole("heading", { name, level: 1 })).fontSize);
    // Display sizes sit above xl, largest first.
    await expect(size("Page title")).toBeGreaterThan(size("Smaller page title"));
    await expect(size("Smaller page title")).toBeGreaterThan(size("Default page"));
  },
};

/** A destructive heading marks a section that needs attention, described for assistive technology by its message. */
export const DestructiveTone: Story = {
  render: () => (
    <>
      <Heading level={3} tone="destructive" aria-describedby="heading-tone-error">
        Which layout should take precedence?
      </Heading>
      <p id="heading-tone-error" className="text-sm text-destructive">
        Answer this question
      </p>
      <Heading level={3}>Should rows keep their padding?</Heading>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const marked = canvas.getByRole("heading", { name: "Which layout should take precedence?", level: 3 });
    const plain = canvas.getByRole("heading", { name: "Should rows keep their padding?", level: 3 });
    await expect(marked).toHaveAccessibleDescription("Answer this question");
    // The marked heading takes the destructive colour of its message; an unmarked one keeps the foreground colour.
    const message = canvas.getByText("Answer this question");
    await expect(getComputedStyle(marked).color).toBe(getComputedStyle(message).color);
    await expect(getComputedStyle(plain).color).not.toBe(getComputedStyle(marked).color);
  },
};

export const Truncated: Story = {
  args: { truncate: true, children: "A heading far too long to fit within the narrow column" },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const heading = within(canvasElement).getByRole("heading", { level: 2 });
    await expect(heading.scrollWidth).toBeGreaterThan(heading.clientWidth);
  },
};

/**
 * A heading with tabIndex={-1} takes focus from code and draws nothing, because it cannot be operated. One that is a Tab
 * stop shows the theme's focus outline.
 */
export const ProgrammaticFocus: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      <Heading level={1} tabIndex={-1}>
        Choose a hero direction
      </Heading>
      <Heading level={2} tabIndex={0}>
        Compare both directions
      </Heading>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The browser shows focus set from code only after keyboard use.
    await userEvent.tab();
    const tabStop = canvas.getByRole("heading", { name: "Compare both directions", level: 2 });
    await expect(tabStop).toHaveFocus();
    await expect(getComputedStyle(tabStop).outlineStyle).toBe("solid");

    const heading = canvas.getByRole("heading", { name: "Choose a hero direction", level: 1 });
    heading.focus();
    await expect(heading).toHaveFocus();
    await expect(heading.matches(":focus-visible")).toBe(true);
    const style = getComputedStyle(heading);
    await expect(style.outlineStyle).toBe("none");
    await expect(style.boxShadow).toBe("none");
  },
};

export const Display: Story = {
  render: () => (
    <Heading level={1} size="display">
      Make a night <em>of it.</em>
    </Heading>
  ),
  play: async ({ canvasElement }) => {
    const title = within(canvasElement).getByRole("heading", { name: "Make a night of it.", level: 1 });
    await expect(Number.parseFloat(getComputedStyle(title).fontSize)).toBeGreaterThanOrEqual(56);
    await expect(getComputedStyle(title.querySelector("em")!).color).not.toBe(getComputedStyle(title).color);
  },
};

export const OwnTypeface: Story = {
  render: () => (
    <>
      <div style={{ "--ag-font-heading": "Georgia, serif" } as CSSProperties}>
        <Heading level={2}>In the heading typeface</Heading>
        <CardTitle>A card title follows</CardTitle>
      </div>
      <div className="font-mono">
        <Heading level={2}>Like the text around it</Heading>
      </div>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const inherited = canvas.getByRole("heading", { name: "Like the text around it" });
    await expect(getComputedStyle(canvas.getByRole("heading", { name: "In the heading typeface" })).fontFamily).toBe(
      "Georgia, serif",
    );
    await expect(getComputedStyle(canvas.getByText("A card title follows")).fontFamily).toBe("Georgia, serif");
    await expect(getComputedStyle(inherited).fontFamily).toBe(getComputedStyle(inherited.parentElement!).fontFamily);
  },
};
