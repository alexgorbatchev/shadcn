import type { Meta, StoryObj } from "@storybook/react-vite";
import { PencilIcon } from "lucide-react";
import { expect, fn, within } from "storybook/test";
import { TreeDiagram, type ITreeDiagramNode } from "../../TreeDiagram";

const onChange = fn<(id: string) => void>();
const answered = (id: string, label: string, detail: string, children?: ITreeDiagramNode[]): ITreeDiagramNode => ({
  id,
  label,
  detail,
  state: "done",
  stateLabel: "Answered",
  action: { label: "Change the answer", icon: <PencilIcon />, onSelect: () => onChange(id) },
  children,
});
const waiting = (id: string, label: string, children?: ITreeDiagramNode[]): ITreeDiagramNode => ({
  id,
  label,
  state: "current",
  stateLabel: "Waiting for you",
  children,
});
const later = (id: string, label: string, children?: ITreeDiagramNode[]): ITreeDiagramNode => ({
  id,
  label,
  state: "planned",
  stateLabel: "Later",
  children,
});

const NODES: ITreeDiagramNode[] = [
  answered("scope", "Which screens", "Lists, reading view and tasks", [
    answered("lists", "Number of lists", "Three lists, one per kind of turn", [
      waiting("order", "Order in Answer", [later("grouping", "Grouping by project")]),
      { ...later("unread", "What counts as new"), note: "Also after Reports" },
    ]),
    {
      id: "reports",
      label: "Reports",
      detail: "Always the same outline",
      state: "attention",
      stateLabel: "Asked again",
    },
  ]),
  waiting("font", "Typeface"),
];

const meta: Meta<typeof TreeDiagram> = {
  title: "@alexgorbatchev/shadcn/components/data-display/TreeDiagram",
  component: TreeDiagram,
  tags: ["autodocs", "test"],
  args: { label: "Decisions", nodes: NODES },
  decorators: [
    (Story, { parameters }) => (
      <div style={{ width: typeof parameters.width === "string" ? parameters.width : "48rem" }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof TreeDiagram>;

function boxOf(canvasElement: HTMLElement, label: string): DOMRect {
  const node = within(canvasElement).getByText(label).closest("[data-slot='tree-diagram-node']");
  if (!node) throw new Error(`No node is called ${label}`);
  return node.getBoundingClientRect();
}
/** Nothing is cut off or scrolls sideways. */
function hasSidewaysScroll(canvasElement: HTMLElement): boolean {
  const tree = canvasElement.querySelector("[data-slot='tree-diagram']");
  return !tree || tree.scrollWidth > tree.clientWidth;
}

/** Four levels fit a reading column side by side. */
export const Default: Story = {
  parameters: { wide: true },
  play: async ({ canvasElement, userEvent }) => {
    onChange.mockClear();
    const canvas = within(canvasElement);
    const parent = boxOf(canvasElement, "Which screens");
    await expect(boxOf(canvasElement, "Number of lists").left).toBeGreaterThan(parent.right);
    await expect(boxOf(canvasElement, "Number of lists").top).toBe(parent.top);
    await expect(boxOf(canvasElement, "Reports").left).toBe(boxOf(canvasElement, "Number of lists").left);
    await expect(hasSidewaysScroll(canvasElement)).toBe(false);
    await expect(canvas.queryByRole("button", { name: /Order in Answer/u })).not.toBeInTheDocument();
    const change = canvas.getByRole("button", {
      name: /^Number of lists\s+Answered\s?: Three lists, one per kind of turn/u,
    });
    await expect(change).toHaveAccessibleDescription("Change the answer");
    await userEvent.click(change);
    await expect(onChange.mock.calls).toEqual([["lists"]]);
  },
};

/** Where the boxes do not fit side by side, the tree is an indented list. */
export const Narrow: Story = {
  parameters: { width: "20rem" },
  play: async ({ canvasElement }) => {
    const parent = boxOf(canvasElement, "Which screens");
    const child = boxOf(canvasElement, "Number of lists");
    await expect(child.top).toBeGreaterThanOrEqual(parent.bottom);
    await expect(child.left).toBeGreaterThan(parent.left);
    await expect(child.right).toBe(parent.right);
    await expect(hasSidewaysScroll(canvasElement)).toBe(false);
  },
};

/** A shallower tree draws its boxes in less room. */
export const ThreeLevels: Story = {
  args: {
    nodes: [answered("a", "First", "Done", [waiting("b", "Second", [later("c", "Third"), later("d", "Fourth")])])],
  },
  parameters: { wide: true, width: "36rem" },
  play: async ({ canvasElement }) => {
    await expect(boxOf(canvasElement, "Third").left).toBeGreaterThan(boxOf(canvasElement, "Second").right);
    await expect(boxOf(canvasElement, "Fourth").top).toBeGreaterThanOrEqual(boxOf(canvasElement, "Third").bottom);
    await expect(hasSidewaysScroll(canvasElement)).toBe(false);
  },
};

/** Five levels never fit a reading column, so the tree is a list at any width. */
export const Deep: Story = {
  args: {
    nodes: [
      answered("a", "First", "Done", [
        waiting("b", "Second", [later("c", "Third", [later("d", "Fourth", [later("e", "Fifth")])])]),
      ]),
    ],
  },
  play: async ({ canvasElement }) => {
    await expect(boxOf(canvasElement, "Second").top).toBeGreaterThanOrEqual(boxOf(canvasElement, "First").bottom);
    await expect(boxOf(canvasElement, "Fifth").right).toBe(boxOf(canvasElement, "First").right);
  },
};
