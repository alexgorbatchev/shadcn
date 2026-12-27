import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ShieldBanIcon } from "lucide-react";
import { Button } from "../../Button";
import { useState, type ReactElement } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { TreeSelect, type ITreeSelectNode, type ITreeSelectProps } from "../../tree";

const destinations: ITreeSelectNode[] = [
  {
    id: "website",
    label: "Website redesign",
    children: [
      { id: "homepage", label: "Homepage" },
      { id: "navigation", label: "Navigation" },
      { id: "old", label: "Old explorations", disabledReason: "Archived" },
    ],
  },
  {
    id: "research",
    label: "CUSTOMER RESEARCH SYNTHESIS",
    children: [
      {
        id: "2026",
        label: "2026",
        children: [{ id: "november", label: "November", children: [{ id: "week46", label: "Week 46" }] }],
      },
    ],
  },
  { id: "offsite", label: "Archived: Q3 offsite", disabledReason: "Archived" },
];

const choose = fn();

function findDestinationLabel(nodes: readonly ITreeSelectNode[], id: string | null): string | undefined {
  for (const node of nodes) {
    if (node.id === id) return node.label;
    const label = node.children && findDestinationLabel(node.children, id);
    if (label !== undefined) return label;
  }
}

function Picker(props: Partial<ITreeSelectProps>): ReactElement {
  const [value, setValue] = useState<string | null>("navigation");
  return (
    <div className="grid w-[360px] max-w-full gap-2">
      <TreeSelect
        nodes={destinations}
        value={value}
        currentId="navigation"
        label="Destination"
        filterLabel="Filter places"
        filterPlaceholder="Filter places"
        onValueChange={(id) => {
          choose(id);
          setValue(id);
        }}
        {...props}
      />
      <output aria-label="Chosen" className="text-sm text-muted-foreground">
        Selected destination: {findDestinationLabel(destinations, value) ?? "None"}
      </output>
    </div>
  );
}

const meta: Meta<typeof TreeSelect> = {
  component: TreeSelect,
  title: "@alexgorbatchev/shadcn/components/navigation/TreeSelect",
  tags: ["autodocs", "test"],
  render: () => <Picker />,
  beforeEach: () => {
    choose.mockClear();
  },
};
export default meta;
type Story = StoryObj<typeof TreeSelect>;

/** Every place shows in its hierarchy; the current place is marked and archived places are listed but not choosable. */
export const Hierarchy: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tree = canvas.getByRole("tree", { name: "Destination" });
    await expect(within(tree).getByRole("treeitem", { name: "Week 46" })).toBeVisible();
    // Places carry no file or folder icon: a leaf place is still a place, and the disclosure shows what holds others.
    await expect(tree.querySelector("[data-slot=tree-item] svg.lucide-file")).toBeNull();
    // Leaves and branches of one level share a label edge, and each level starts a small step after its parent.
    const labelLeft = (name: string) =>
      within(tree).getByRole("treeitem", { name }).querySelector(".truncate")!.getBoundingClientRect().left;
    await expect(labelLeft("Archived: Q3 offsite")).toBe(labelLeft("Website redesign"));
    for (const [parent, child] of [
      ["Website redesign", "Homepage"],
      ["November", "Week 46"],
    ] as const) {
      await expect(labelLeft(child)).toBeGreaterThan(labelLeft(parent));
      await expect(labelLeft(child) - labelLeft(parent)).toBeLessThanOrEqual(16);
    }
    await expect(within(tree).getByRole("treeitem", { name: "Navigation" })).toHaveAccessibleDescription(
      "Current location",
    );
    await expect(within(tree).getByRole("treeitem", { name: "Navigation" })).toHaveAttribute("data-dimmed", "");
    const archived = within(tree).getByRole("treeitem", { name: "Old explorations" });
    await expect(archived).toHaveAccessibleDescription("Archived");
    await expect(archived).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(archived);
    await expect(choose).not.toHaveBeenCalled();
    const homepage = within(tree).getByRole("treeitem", { name: "Homepage" });
    await userEvent.click(homepage);
    await expect(choose).toHaveBeenCalledWith("homepage");
    await expect(canvas.getByLabelText("Chosen")).toHaveTextContent("Selected destination: Homepage");
    await expect(homepage.querySelector("[data-slot=tree-item-marker] svg")).not.toBeNull();
    await expect(getComputedStyle(homepage).borderTopColor).not.toBe("rgba(0, 0, 0, 0)");
  },
};

export const GrowingHeight: Story = {
  render: () => (
    <div className="flex h-[500px] w-[360px] flex-col">
      <TreeSelect
        nodes={destinations.slice(0, 1)}
        value="homepage"
        currentId="navigation"
        label="Destination"
        filterLabel="Filter places"
        filterPlaceholder="Filter places"
        grow
        onValueChange={choose}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tree = canvas.getByRole("tree", { name: "Destination" });
    await expect(tree.getBoundingClientRect().height).toBeGreaterThan(350);
  },
};

/** The filter matches any place's name and keeps its ancestors in view; ↓ enters the tree and Enter chooses. */
export const FilterAndKeys: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("searchbox", { name: "Filter places" }), "week");
    const tree = canvas.getByRole("tree", { name: "Destination" });
    await waitFor(() => expect(within(tree).queryByRole("treeitem", { name: "Homepage" })).not.toBeInTheDocument());
    for (const name of ["CUSTOMER RESEARCH SYNTHESIS", "2026", "November", "Week 46"])
      await expect(within(tree).getByRole("treeitem", { name })).toBeVisible();
    await userEvent.keyboard("{ArrowDown}");
    await expect(within(tree).getByRole("treeitem", { name: "CUSTOMER RESEARCH SYNTHESIS" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
    await waitFor(() => expect(within(tree).getByRole("treeitem", { name: "Week 46" })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expect(choose).toHaveBeenCalledWith("week46");
  },
};

/** A filter that matches nothing says so. */
export const NoMatches: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("searchbox", { name: "Filter places" }), "zzz");
    await expect(canvas.getByText("No matches")).toHaveAttribute("role", "status");
    await expect(canvas.queryByRole("tree")).not.toBeInTheDocument();
  },
};

/** Space chooses too, and a disabled picker chooses nothing. */
export const SpaceAndDisabled: Story = {
  render: () => <Picker />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const homepage = canvas.getByRole("treeitem", { name: "Homepage" });
    homepage.focus();
    await userEvent.keyboard(" ");
    await expect(choose).toHaveBeenCalledWith("homepage");
  },
};

export const Disabled: Story = {
  render: () => <Picker isDisabled />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("searchbox", { name: "Filter places" })).toBeDisabled();
    for (const row of canvas.getAllByRole("treeitem")) await expect(row).toHaveAttribute("data-dimmed", "");
    await userEvent.click(canvas.getByRole("treeitem", { name: "Homepage" }));
    await expect(choose).not.toHaveBeenCalled();
  },
};

/** A previously chosen node that later becomes disabled loses active selection styling and stays dimmed on focus. */
export const RefusedChoiceUnselected: Story = {
  render: function Render() {
    const [refused, setRefused] = useState(false);
    const dynamicNodes: ITreeSelectNode[] = destinations.map((root) =>
      root.id !== "website"
        ? root
        : {
            ...root,
            children: root.children?.map((child) =>
              child.id === "homepage" && refused ? { ...child, disabledReason: "Can't move here" } : child,
            ),
          },
    );
    return (
      <div className="flex w-[360px] flex-col gap-2">
        <TreeSelect
          nodes={dynamicNodes}
          value="homepage"
          currentId="navigation"
          label="Destination"
          onValueChange={choose}
        />
        <Button variant="outline" onClick={() => setRefused(true)}>
          <ShieldBanIcon data-icon="inline-start" aria-hidden="true" />
          Refuse choice
        </Button>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const homepage = canvas.getByRole("treeitem", { name: "Homepage" });
    await expect(homepage).toHaveAttribute("aria-selected", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Refuse choice" }));
    await waitFor(() => expect(homepage).toHaveAttribute("aria-disabled", "true"));
    await expect(homepage).toHaveAttribute("aria-selected", "false");
    await expect(homepage.querySelector("[data-slot=tree-item-marker] svg")).toBeNull();
    await expect(getComputedStyle(homepage).borderTopColor).toBe("rgba(0, 0, 0, 0)");
    await expect(getComputedStyle(homepage).cursor).toBe("not-allowed");
    homepage.focus();
    // The refused row retains a visible focus outline without selection styling.
    await expect(getComputedStyle(homepage).outlineStyle).toBe("solid");
    await expect(getComputedStyle(homepage).boxShadow).toBe("none");
    await expect(getComputedStyle(homepage).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    const dimmedLabel = homepage.querySelector<HTMLElement>("[data-slot=tree-item-description]");
    await expect(dimmedLabel).not.toBeNull();
    // The refused place reads as quietly as the reason beside it.
    const labelText = within(homepage).getByText("Homepage");
    await expect(getComputedStyle(labelText).color).toBe(getComputedStyle(dimmedLabel!).color);
    const currentDescription = canvas
      .getByRole("treeitem", { name: "Navigation" })
      .querySelector<HTMLElement>("[data-slot=tree-item-description]");
    await expect(currentDescription).not.toBeNull();
    await expect(getComputedStyle(currentDescription!).color).not.toBe(getComputedStyle(canvasElement).color);
  },
};
