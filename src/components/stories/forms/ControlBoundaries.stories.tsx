import { useState } from "react";
import type { ReactElement } from "react";
import {
  ArchiveIcon,
  BoldIcon,
  BookOpenIcon,
  ChevronsUpDownIcon,
  CircleQuestionMarkIcon,
  ClockIcon,
  EllipsisIcon,
  FileTextIcon,
  ItalicIcon,
  MessageSquareIcon,
  MessageSquarePlusIcon,
  RulerIcon,
  ScanTextIcon,
  SearchIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Button } from "../../Button";
import { ButtonGroup } from "../../ButtonGroup";
import { Checkbox } from "../../Checkbox";
import { Input } from "../../Input";
import { OptionCard, OptionCardGroup } from "../../OptionCardGroup";
import { RadioGroup, RadioGroupItem } from "../../RadioGroup";
import { Table, TableHead, TableHeader, TableRow } from "../../Table";
import { Textarea } from "../../Textarea";
import { Toggle } from "../../Toggle";
import { ToggleGroup, ToggleGroupItem } from "../../ToggleGroup";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink } from "../../Toolbar";
import {
  boundaryContrast,
  findBorderlessTextButtons,
  minimumBoundaryContrast,
} from "../../../../.storybook/controlBoundary";
import { findMismatchedSiblingHeights } from "../../../../.storybook/controlHeights";

function ControlBoundaryGallery(): ReactElement {
  return (
    <div className="flex max-w-xl flex-col gap-4 p-panel">
      <Input data-boundary="Input" aria-label="Project name" placeholder="Project name" />
      <Textarea data-boundary="Textarea" aria-label="Notes" placeholder="Notes" />
      {/* Shows the boundary of each size side by side, so its sizes differ on purpose. */}
      <div data-size-showcase className="flex flex-wrap items-center gap-2">
        <Button data-boundary="Outline button" variant="outline">
          <ClockIcon data-icon="inline-start" />
          Later
        </Button>
        <Button data-boundary="Ghost text button" variant="ghost">
          <XIcon data-icon="inline-start" />
          Cancel
        </Button>
        <Button data-boundary="Small ghost text button" variant="ghost" size="sm">
          <XIcon data-icon="inline-start" />
          Close
        </Button>
        <Checkbox data-boundary="Checkbox" aria-label="Notify me" />
        <RadioGroup aria-label="Channel" className="flex gap-4">
          <RadioGroupItem data-boundary="Radio" value="email" aria-label="Email" />
        </RadioGroup>
      </div>
      <OptionCardGroup aria-label="Strategy" defaultValue="rolling">
        <OptionCard data-boundary="Selected option card" value="rolling" label="Rolling update" />
        <OptionCard data-boundary="Option card" value="recreate" label="Recreate" />
        <OptionCard data-boundary="Recommended option card" value="blue-green" label="Blue-green" recommended />
      </OptionCardGroup>
      <ToggleGroup aria-label="Channels" variant="outline" multiple defaultValue={["email"]}>
        <ToggleGroupItem data-boundary="Pressed toggle group item" value="email">
          Email
        </ToggleGroupItem>
        <ToggleGroupItem data-boundary="Toggle group item" value="phone">
          Phone
        </ToggleGroupItem>
      </ToggleGroup>
      <Toggle data-boundary="Pressed borderless toggle" aria-label="Bold" defaultPressed>
        <BoldIcon />
      </Toggle>
      <Toolbar aria-label="Pages tools" variant="plain">
        <ToolbarGroup>
          <ToolbarButton data-boundary="Toolbar button">
            <SearchIcon data-icon="inline-start" />
            Find a page…
          </ToolbarButton>
          <ToolbarButton data-boundary="Pressed toolbar button" aria-pressed>
            <ArchiveIcon data-icon="inline-start" />
            Show archived
          </ToolbarButton>
          <ToolbarButton data-boundary="Pressed icon toolbar button" variant="ghost" aria-label="Italic" aria-pressed>
            <ItalicIcon />
          </ToolbarButton>
          <ToolbarLink data-boundary="Toolbar link" href="#help">
            <CircleQuestionMarkIcon data-icon="inline-start" />
            Help
          </ToolbarLink>
        </ToolbarGroup>
      </Toolbar>
    </div>
  );
}

const meta: Meta<typeof ControlBoundaryGallery> = {
  title: "@alexgorbatchev/shadcn/components/forms/ControlBoundaries",
  component: ControlBoundaryGallery,
  tags: ["test"],
  parameters: {
    docs: {
      description: {
        component:
          "Compare the outlines of the default Later and Cancel buttons with the small Close button. Control boundaries and pressed states must have at least 3:1 contrast against the background in both light and dark themes.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof ControlBoundaryGallery>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    // Native-input controls repeat the attribute on their hidden input; only visible boxes carry a boundary.
    const controls = Array.from(canvasElement.querySelectorAll("[data-boundary]")).filter(
      (control) => control.getBoundingClientRect().width > 1,
    );
    await expect(new Set(controls.map((control) => control.getAttribute("data-boundary"))).size).toBe(17);
    const measured = controls.map((control) => ({
      control: control.getAttribute("data-boundary"),
      passes: boundaryContrast(control) >= minimumBoundaryContrast,
    }));
    await expect(measured.filter((entry) => !entry.passes)).toEqual([]);
    await expect(within(canvasElement).getByRole("button", { name: "Show archived" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

function BorderlessTextDetection(): ReactElement {
  const [showsLabelLikeButton, setShowsLabelLikeButton] = useState(false);
  return (
    // Shows label-like and boundaryless controls side by side, so its sizes differ on purpose.
    <div data-size-showcase className="flex flex-wrap items-center gap-2 p-panel">
      {showsLabelLikeButton && <Button variant="plain">Looks like a label</Button>}
      <Button variant="ghost" size="icon-sm" aria-label="More actions">
        <EllipsisIcon />
      </Button>
      <Button variant="ghost" size="inline">
        <FileTextIcon data-icon="inline-start" />
        Show details
      </Button>
      <Button variant="link">
        <BookOpenIcon data-icon="inline-start" />
        Read the guide
      </Button>
      <Toggle variant="outline" pressed={showsLabelLikeButton} onPressedChange={setShowsLabelLikeButton}>
        <ScanTextIcon data-icon="inline-start" />
        Show label-like buttons
      </Toggle>
      <Table aria-label="Header buttons">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Button variant="plain" size="inline">
                Name
                <ChevronsUpDownIcon aria-hidden="true" />
              </Button>
            </TableHead>
            <TableHead>
              {showsLabelLikeButton ? (
                <Button variant="plain" size="inline">
                  Status
                </Button>
              ) : (
                "Status"
              )}
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    </div>
  );
}

/**
 * The catalog-wide check: a text button with no border, no fill and no link styling is reported; icon buttons,
 * column header buttons that show a sort icon and link-styled actions are not. A column header button without an
 * icon is still reported. Every story test runs this check after it finishes.
 */
export const BorderlessTextButtonsAreReported: Story = {
  render: () => <BorderlessTextDetection />,
  play: async ({ canvasElement, userEvent }) => {
    const toggle = within(canvasElement).getByRole("button", { name: "Show label-like buttons" });
    await userEvent.click(toggle);
    await expect(findBorderlessTextButtons(canvasElement)).toEqual(["Looks like a label", "Status"]);
    await userEvent.click(toggle);
    await expect(findBorderlessTextButtons(canvasElement)).toEqual([]);
  },
};

function SiblingHeightDetection(): ReactElement {
  const [isMismatched, setMismatched] = useState(false);
  return (
    <div className="flex flex-col gap-3 p-panel">
      {/* Toggle Close between the matching small size and the larger default size. */}
      <div className="flex items-center gap-2">
        <Button size="sm">
          <SendIcon data-icon="inline-start" />
          Post comment
        </Button>
        <Button variant="outline" size={isMismatched ? "default" : "sm"}>
          <XIcon data-icon="inline-start" />
          Close
        </Button>
      </div>
      <Toggle variant="outline" size="sm" className="self-start" pressed={isMismatched} onPressedChange={setMismatched}>
        <RulerIcon data-icon="inline-start" />
        Show different heights
      </Toggle>
    </div>
  );
}

/** Sibling buttons of different heights on one row are reported until they share a size (visual QA "sizing"). */
export const SiblingHeightsAreReported: Story = {
  // The reported heights are the ones of this density.
  globals: { density: "comfortable" },
  render: () => <SiblingHeightDetection />,
  play: async ({ canvasElement, userEvent }) => {
    const toggle = within(canvasElement).getByRole("button", { name: "Show different heights" });
    await userEvent.click(toggle);
    await expect(findMismatchedSiblingHeights(canvasElement)).toEqual([
      { label: "Close", height: 28, siblingLabel: "Post comment", siblingHeight: 26 },
    ]);
    await userEvent.click(toggle);
    await expect(findMismatchedSiblingHeights(canvasElement)).toEqual([]);
  },
};

/** One size on a group: filled, outline and icon buttons that name no size share its height. */
export const GroupSizeSharesOneHeight: Story = {
  render: () => (
    <ButtonGroup size="sm" aria-label="Comment actions">
      <Button>
        <MessageSquarePlusIcon data-icon="inline-start" />
        Comment on whole page
      </Button>
      <Button variant="outline">
        <MessageSquareIcon data-icon="inline-start" />
        Comment on…
      </Button>
      <Button variant="outline" size="icon-sm" aria-label="More">
        <EllipsisIcon />
      </Button>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    const heights = [...canvasElement.querySelectorAll("[data-slot='button']")].map(
      (button) => button.getBoundingClientRect().height,
    );
    await expect(new Set(heights).size).toBe(1);
    await expect(canvasElement.querySelector("[data-slot='button']")).toHaveAttribute("data-size", "sm");
    await expect(findMismatchedSiblingHeights(canvasElement)).toEqual([]);
  },
};
