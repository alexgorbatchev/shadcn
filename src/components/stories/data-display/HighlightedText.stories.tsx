import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { HighlightedText } from "../../HighlightedText";

const meta: Meta<typeof HighlightedText> = {
  title: "@alexgorbatchev/shadcn/components/data-display/HighlightedText",
  component: HighlightedText,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "HighlightedText shows `text` with every match of `terms` marked, such as the words a search found in a result's passage. Terms match regardless of case at word boundaries; a string term matches whole words and `{ text, prefix: true }` also matches words that start with it. Each match is a native `<mark>`, which forced colours draw as highlighted text. Place it inside `Text` or an item title to take their size and tone.",
      },
    },
  },
  args: {
    text: "Tomorrow we can look at it tomorrow morning, before the review.",
    terms: ["tomorrow"],
  },
};
export default meta;
type Story = StoryObj<typeof HighlightedText>;

const marksOf = (canvasElement: HTMLElement): string[] =>
  Array.from(canvasElement.querySelectorAll("mark"), (mark) => mark.textContent ?? "");

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(marksOf(canvasElement)).toEqual(["Tomorrow", "tomorrow"]);
    await expect(within(canvasElement).getByText("morning, before the review.", { exact: false })).toBeVisible();
    const mark = canvasElement.querySelector("mark");
    await expect(mark).not.toBeNull();
    await expect(getComputedStyle(mark as Element).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
  },
};

export const WholeWords: Story = {
  args: { text: "To go to Toronto, tomorrow.", terms: ["to"] },
  play: async ({ canvasElement }) => {
    await expect(marksOf(canvasElement)).toEqual(["To", "to"]);
  },
};

export const PrefixTerms: Story = {
  args: { text: "Plan the planning session; the planet can wait.", terms: [{ text: "plan", prefix: true }] },
  play: async ({ canvasElement }) => {
    await expect(marksOf(canvasElement)).toEqual(["Plan", "planning", "planet"]);
  },
};

export const SeveralTerms: Story = {
  args: {
    text: "Call the dentist about the dental plan (urgent?).",
    terms: ["dental plan", "dental", "urgent?", "  "],
  },
  play: async ({ canvasElement }) => {
    await expect(marksOf(canvasElement)).toEqual(["dental plan", "urgent?"]);
    await expect(canvasElement.textContent).toBe("Call the dentist about the dental plan (urgent?).");
  },
};

/** A match that wraps keeps its padding and rounded ends on both lines. */
export const WrappedMatch: Story = {
  args: { text: "Call the dental plan today.", terms: ["dental plan"] },
  decorators: [
    (Story) => (
      <div style={{ width: "8ch" }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const mark = canvasElement.querySelector("mark");
    if (!mark) throw new Error("Expected a match");
    const text = document.createRange();
    text.selectNodeContents(mark);
    const [fills, lines] = [[...mark.getClientRects()], [...text.getClientRects()]];
    await expect(fills).toHaveLength(2);
    for (const [index, fill] of fills.entries()) {
      const line = lines[index];
      if (!line) throw new Error("Expected text in each part of the match");
      await expect(line.left - fill.left).toBeGreaterThanOrEqual(1.5);
      await expect(fill.right - line.right).toBeGreaterThanOrEqual(1.5);
    }
  },
};

export const NoTerms: Story = {
  args: { text: "Nothing is marked without terms.", terms: [] },
  play: async ({ canvasElement }) => {
    await expect(marksOf(canvasElement)).toEqual([]);
    await expect(within(canvasElement).getByText("Nothing is marked without terms.")).toBeVisible();
  },
};

export const EmptyText: Story = {
  args: { text: "", terms: ["anything"], "aria-label": "Empty passage" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText("Empty passage").childElementCount).toBe(0);
  },
};

export const Unicode: Story = {
  args: { text: "Café, café au lait and cafés.", terms: ["café"] },
  play: async ({ canvasElement }) => {
    await expect(marksOf(canvasElement)).toEqual(["Café", "café"]);
  },
};
