import type { Separator } from "@base-ui/react/separator";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { useState, type ComponentProps, type MouseEvent } from "react";
import {
  CheckIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  FileIcon,
  PlayIcon,
  RotateCwIcon,
  UserIcon,
  UserPlusIcon,
} from "lucide-react";
import { Button } from "../../Button";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "../../ContextMenu";
import { ScrollableExample } from "../ScrollableExample";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "../../Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../DropdownMenu";
import { fixture_avatarImage } from "../fixtures";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemLink,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "../../Item";

const meta: Meta<typeof Item> = {
  title: "@alexgorbatchev/shadcn/components/data-display/Item",
  component: Item,
  tags: ["autodocs", "test"],
  argTypes: {
    variant: { control: "select", options: ["default", "outline", "muted", "flush"] },
    size: { control: "select", options: ["default", "sm", "xs"] },
    density: { control: "select", options: ["compact", "comfortable"] },
  },
};
export default meta;
type Story = StoryObj<typeof Item>;
function DocumentItems({ args, isRtl = false }: { args: ComponentProps<typeof Item>; isRtl?: boolean }) {
  const copy = isRtl
    ? {
        list: "المستندات",
        workspace: "مساحة العمل",
        title: "ملاحظات المشروع",
        description: "ملاحظات مشتركة للفريق.",
        save: "حفظ الملاحظات",
        status: "حالة الحفظ",
        saved: "تم الحفظ",
        unsaved: "غير محفوظة",
        archive: "الأرشيف",
        archiveDescription: "تصفح الملاحظات السابقة.",
      }
    : {
        list: "Documents",
        workspace: "Workspace",
        title: "Project notes",
        description: "Shared notes for the team.",
        save: "Save notes",
        status: "Save status",
        saved: "Saved",
        unsaved: "Unsaved",
        archive: "Archive",
        archiveDescription: "Browse earlier notes.",
      };
  const [saved, setSaved] = useState(false);
  return (
    <ItemGroup aria-label={copy.list} lang={isRtl ? "ar" : undefined}>
      <Item {...args} role="listitem">
        <ItemHeader>{copy.workspace}</ItemHeader>
        <ItemMedia variant="icon">
          <FileIcon data-testid="default-item-icon" aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{copy.title}</ItemTitle>
          <ItemDescription>{copy.description}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button onClick={() => setSaved(true)}>
            <CheckIcon aria-hidden="true" data-icon="inline-start" />
            {copy.save}
          </Button>
        </ItemActions>
        <ItemFooter>
          <output aria-label={copy.status}>{saved ? copy.saved : copy.unsaved}</output>
        </ItemFooter>
      </Item>
      <ItemSeparator />
      <div role="listitem">
        <Item {...args} render={<a href="#archive" />}>
          <ItemContent>
            <ItemTitle>{copy.archive}</ItemTitle>
            <ItemDescription>{copy.archiveDescription}</ItemDescription>
          </ItemContent>
        </Item>
      </div>
    </ItemGroup>
  );
}

export const Default: Story = {
  render: (args) => <DocumentItems args={args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("list", { name: "Documents" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    await expect(canvas.getByRole("link", { name: "Archive Browse earlier notes." })).toHaveAttribute(
      "href",
      "#archive",
    );
    const icon = canvas.getByTestId("default-item-icon").getBoundingClientRect();
    const title = canvas.getByText("Project notes").getBoundingClientRect();
    await expect(icon.top).toBeGreaterThanOrEqual(title.top - 1);
    await expect(icon.bottom).toBeLessThanOrEqual(title.bottom + 1);
    await userEvent.click(canvas.getByRole("button", { name: "Save notes" }));
    await expect(canvas.getByRole("status", { name: "Save status" })).toHaveTextContent("Saved");
  },
};
export const Outline: Story = { ...Default, args: { variant: "outline" } };
export const Muted: Story = { ...Default, args: { variant: "muted", size: "sm" } };
export const Flush: Story = { ...Default, args: { variant: "flush", size: "xs" } };
export const Compact: Story = { ...Default, args: { density: "compact", size: "xs" } };

export const TitleMedia: Story = {
  render: (args) => (
    <Item {...args}>
      <ItemContent>
        <ItemTitle>
          <ItemMedia>
            <FileIcon data-testid="title-icon" aria-hidden="true" />
          </ItemMedia>
          <span>Document title</span>
        </ItemTitle>
      </ItemContent>
    </Item>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getByTestId("title-icon").getBoundingClientRect();
    const text = canvas.getByText("Document title").getBoundingClientRect();
    await expect(text.left).toBeGreaterThan(icon.right);
    await expect(Math.abs(text.top + text.height / 2 - icon.top - icon.height / 2)).toBeLessThan(1);
  },
};

export const WrappedTitle: Story = {
  render: (args) => (
    <div data-testid="title-container" className="w-56">
      <Item {...args} render={<dl />}>
        <ItemContent>
          <dt>
            <ItemTitle wrap>
              <ItemMedia variant="icon">
                <FileIcon aria-hidden="true" />
              </ItemMedia>
              A long saved title with repeated details and a verylongunbrokenmarkertitlethatmustremainreadable
            </ItemTitle>
          </dt>
          <dd className="ps-6 text-sm text-muted-foreground">Saved item details</dd>
        </ItemContent>
      </Item>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const term = canvas.getByRole("term");
    const title = within(term).getByText(
      "A long saved title with repeated details and a verylongunbrokenmarkertitlethatmustremainreadable",
    );
    await expect(title.scrollHeight).toBeLessThanOrEqual(title.clientHeight);
    await expect(term.scrollWidth).toBeLessThanOrEqual(term.clientWidth);
    await expect(term.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas.getByTestId("title-container").getBoundingClientRect().right,
    );
    await expect(term.getBoundingClientRect().height).toBeGreaterThan(
      Number.parseFloat(getComputedStyle(title).lineHeight) * 2,
    );
    await expect(canvas.getByRole("definition")).toHaveTextContent("Saved item details");
  },
};

/**
 * A list row on a phone: the title over one wrapping description. `wrap` keeps every line of the description, and the
 * leading icon sits on the title's first line while the trailing chevron stays centred on the row.
 */
export const WrappedDescription: Story = {
  render: (args) => (
    <div data-testid="phone-row" className="w-72">
      <Item {...args} size="xs" variant="outline">
        <ItemMedia data-testid="leading-icon" variant="icon" aria-hidden="true">
          <FileIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle wrap>Brand questionnaire</ItemTitle>
          <ItemDescription wrap>
            Studio › Marketing › Launch planning · 3 decisions · waiting 2 d · Your agent replied to your comment
          </ItemDescription>
        </ItemContent>
        <ItemMedia data-testid="trailing-icon" variant="icon" aria-hidden="true">
          <ChevronRightIcon />
        </ItemMedia>
      </Item>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const row = canvas.getByTestId("phone-row");
    const title = row.querySelector<HTMLElement>('[data-slot="item-title"]')!;
    const description = row.querySelector<HTMLElement>('[data-slot="item-description"]')!;
    // Every line of the description shows: it wraps to three lines here and nothing is clamped.
    const lineHeight = Number.parseFloat(getComputedStyle(description).lineHeight);
    await expect(description.getBoundingClientRect().height).toBeGreaterThan(lineHeight * 2.5);
    await expect(description.scrollHeight).toBeLessThanOrEqual(description.clientHeight);
    // The leading icon is centred on the title's first line, not on the whole block.
    const titleBox = title.getBoundingClientRect();
    const titleLine = Number.parseFloat(getComputedStyle(title).lineHeight);
    const icon = canvas.getByTestId("leading-icon").querySelector("svg")!.getBoundingClientRect();
    await expect(Math.abs(icon.top + icon.height / 2 - (titleBox.top + titleLine / 2))).toBeLessThanOrEqual(0.5);
    // The chevron stays centred on the row.
    const rowBox = row.querySelector('[data-slot="item"]')!.getBoundingClientRect();
    const chevron = canvas.getByTestId("trailing-icon").getBoundingClientRect();
    await expect(Math.abs(chevron.top + chevron.height / 2 - (rowBox.top + rowBox.height / 2))).toBeLessThanOrEqual(1);
  },
};

export const TruncatedTitle: Story = {
  render: (args) => {
    const longTitle =
      "Q1 · Should the homelab security audit accept the webhook endpoint as an approved ingress route?";
    return (
      <div className="flex flex-col gap-4">
        <div data-testid="narrow-item" className="w-80 max-w-full">
          <Item {...args} size="xs" variant="outline">
            <ItemContent>
              <ItemTitle truncate title={longTitle}>
                {longTitle}
              </ItemTitle>
            </ItemContent>
            <ItemActions>
              <ItemDescription>waiting 1 d</ItemDescription>
            </ItemActions>
          </Item>
        </div>
        <ScrollableExample label="Wide item" hint="Scroll to see the full-width row">
          <div data-testid="wide-item" className="w-[64rem]">
            <Item {...args} size="xs" variant="outline">
              <ItemContent>
                <ItemTitle truncate title={longTitle}>
                  {longTitle}
                </ItemTitle>
              </ItemContent>
              <ItemActions>
                <ItemDescription>waiting 1 d</ItemDescription>
              </ItemActions>
            </Item>
          </div>
        </ScrollableExample>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const narrowBox = canvas.getByTestId("narrow-item");
    const narrowTitle = narrowBox.querySelector<HTMLElement>('[data-slot="item-title"]')!;
    const narrowActions = narrowBox.querySelector<HTMLElement>('[data-slot="item-actions"]')!;
    // In a narrow container, the title truncates with CSS ellipsis on one line and leaves actions on the same row.
    await expect(getComputedStyle(narrowTitle).textOverflow).toBe("ellipsis");
    await expect(narrowTitle.scrollWidth).toBeGreaterThan(narrowTitle.clientWidth);
    await expect(
      Math.abs(narrowTitle.getBoundingClientRect().top - narrowActions.getBoundingClientRect().top),
    ).toBeLessThan(8);
    await expect(narrowActions.getBoundingClientRect().right).toBeLessThanOrEqual(
      narrowBox.getBoundingClientRect().right + 1,
    );

    // When room is available, the full title renders without overflowing.
    const wideBox = canvas.getByTestId("wide-item");
    const wideTitle = wideBox.querySelector<HTMLElement>('[data-slot="item-title"]')!;
    await expect(wideTitle.scrollWidth).toBeLessThanOrEqual(wideTitle.clientWidth + 1);
  },
};

const separatorClassName = fn((state: Separator.State) =>
  state.orientation === "horizontal" ? "data-[orientation=horizontal]:h-2" : "data-[orientation=vertical]:w-2",
);
export const NativeSeparatorCallback: Story = {
  render: () => {
    const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
    return (
      <ItemGroup
        aria-label="Orientation-aware documents"
        className={orientation === "horizontal" ? "flex-col" : "flex-row"}
      >
        <Item role="listitem" className="min-w-0 flex-1 flex-col items-start">
          <ItemContent>
            <ItemTitle>Project notes</ItemTitle>
            <ItemDescription>Adjust the document separator.</ItemDescription>
          </ItemContent>
          <ItemActions className="max-w-full">
            <Button
              size="content"
              className="max-w-full"
              onClick={() => setOrientation(orientation === "horizontal" ? "vertical" : "horizontal")}
            >
              <RotateCwIcon aria-hidden="true" data-icon="inline-start" />
              Rotate separator
            </Button>
          </ItemActions>
        </Item>
        <ItemSeparator orientation={orientation} className={separatorClassName} />
        <Item role="listitem" className="min-w-0 flex-1">
          <ItemContent>
            <ItemTitle>Archive</ItemTitle>
            <ItemDescription>Earlier project notes.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const separator = canvas.getByRole("separator");
    await expect(separatorClassName).toHaveBeenCalledWith(expect.objectContaining({ orientation: "horizontal" }));
    await expect(separator.getBoundingClientRect().height).toBe(8);
    await userEvent.click(canvas.getByRole("button", { name: "Rotate separator" }));
    await waitFor(() => expect(separator).toHaveAttribute("aria-orientation", "vertical"));
    await expect(separatorClassName).toHaveBeenCalledWith(expect.objectContaining({ orientation: "vertical" }));
    await waitFor(() => expect(separator.getBoundingClientRect().width).toBe(8));
    await expect(separator.getBoundingClientRect().height).toBeGreaterThan(0);
  },
};

export const RightToLeft: Story = {
  render: (args) => <DocumentItems args={args} isRtl />,
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const description = canvas.getByText("ملاحظات مشتركة للفريق.");
    const content = description.closest('[data-slot="item-content"]') as HTMLElement;
    const range = canvasElement.ownerDocument.createRange();
    range.selectNodeContents(description);
    await expect(
      Math.abs(range.getBoundingClientRect().right - content.getBoundingClientRect().right),
    ).toBeLessThanOrEqual(1);
    const icon = canvas.getByTestId("default-item-icon").getBoundingClientRect();
    const title = canvas.getByText("ملاحظات المشروع").getBoundingClientRect();
    await expect(icon.top).toBeGreaterThanOrEqual(title.top - 1);
    await expect(icon.bottom).toBeLessThanOrEqual(title.bottom + 1);
    await userEvent.click(canvas.getByRole("button", { name: "حفظ الملاحظات" }));
    await expect(canvas.getByRole("status", { name: "حالة الحفظ" })).toHaveTextContent("تم الحفظ");
  },
};

export const WithAvatar: Story = {
  render: (args) => (
    <Item {...args} variant="outline">
      <ItemMedia>
        <Avatar>
          <AvatarImage src={fixture_avatarImage} alt="Alex" />
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Alex</ItemTitle>
        <ItemDescription>Project owner</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" onClick={onOpenProfile}>
          <ExternalLinkIcon aria-hidden="true" data-icon="inline-start" />
          Open profile
        </Button>
      </ItemActions>
    </Item>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const image = await canvas.findByRole("img", { name: "Alex" });
    await waitFor(() => expect((image as HTMLImageElement).naturalWidth).toBeGreaterThan(0));
    await expect(image).toBeVisible();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Open profile" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(onOpenProfile).toHaveBeenCalledOnce();
  },
};
const onOpenProfile = fn();
export const WithAvatarGroup: Story = {
  render: function Render(args) {
    const [invited, setInvited] = useState(false);
    return (
      <Item {...args} variant="outline" className="max-w-lg">
        <ItemMedia>
          <AvatarGroup aria-label="Team members">
            {["Alex", "Jordan", "Sam"].map((name) => (
              <Avatar key={name}>
                <AvatarImage src={fixture_avatarImage} alt={name} />
                <AvatarFallback>{name.slice(0, 1)}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Project team</ItemTitle>
          <ItemDescription>Invite your team to collaborate.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" onClick={() => setInvited(true)}>
            <UserPlusIcon aria-hidden="true" data-icon="inline-start" />
            Invite team
          </Button>
        </ItemActions>
        <ItemFooter>
          <output aria-label="Invitation status">{invited ? "Invited" : "Pending"}</output>
        </ItemFooter>
      </Item>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const images = canvas.getAllByRole("img");
    await waitFor(() => images.forEach((image) => expect((image as HTMLImageElement).naturalWidth).toBeGreaterThan(0)));
    const rtl = getComputedStyle(images[0]).direction === "rtl";
    const bounds = images.map((image) => image.getBoundingClientRect());
    for (let index = 1; index < bounds.length; index++) {
      const previous = bounds[index - 1];
      const current = bounds[index];
      const overlap = rtl ? current.right - previous.left : previous.right - current.left;
      await expect(overlap).toBeGreaterThan(0);
      await expect(overlap).toBeLessThan(current.width / 4);
    }
    await userEvent.tab();
    const invite = canvas.getByRole("button", { name: "Invite team" });
    await expect(invite).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status", { name: "Invitation status" })).toHaveTextContent("Invited");
  },
};
export const RightToLeftAvatarGroup: Story = {
  ...WithAvatarGroup,
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
async function expectImageSize(canvasElement: HTMLElement, size: number): Promise<void> {
  const image = await within(canvasElement).findByRole("img", { name: "Project preview" });
  await waitFor(() => expect((image as HTMLImageElement).naturalWidth).toBeGreaterThan(0));
  await expect(image.getBoundingClientRect().width).toBe(size);
  await expect(image.getBoundingClientRect().height).toBe(size);
  await expect(getComputedStyle(image).objectFit).toBe("cover");
}
export const WithImage: Story = {
  render: (args) => (
    <Item {...args} variant="outline">
      <ItemMedia variant="image">
        <img src={fixture_avatarImage} alt="Project preview" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Project preview</ItemTitle>
        <ItemDescription>Latest project snapshot.</ItemDescription>
      </ItemContent>
    </Item>
  ),
  play: async ({ canvasElement }) => expectImageSize(canvasElement, 40),
};
export const SmallImage: Story = {
  ...WithImage,
  args: { size: "sm" },
  play: async ({ canvasElement }) => expectImageSize(canvasElement, 32),
};
export const ExtraSmallImage: Story = {
  ...WithImage,
  args: { size: "xs" },
  play: async ({ canvasElement }) => expectImageSize(canvasElement, 24),
};
export const Header: Story = {
  render: () => (
    <ItemGroup aria-label="Project stages" className="grid grid-cols-3">
      <Item variant="outline" role="listitem">
        <ItemHeader>
          <img src={fixture_avatarImage} alt="Build preview" className="aspect-square w-full object-cover" />
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Build</ItemTitle>
          <ItemDescription>Create the project.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" role="listitem">
        <ItemHeader>
          <img src={fixture_avatarImage} alt="Ship preview" className="aspect-square w-full object-cover" />
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Ship</ItemTitle>
          <ItemDescription>Release the project.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" role="listitem">
        <ItemHeader>
          <img src={fixture_avatarImage} alt="Observe preview" className="aspect-square w-full object-cover" />
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Observe</ItemTitle>
          <ItemDescription>Monitor the project.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = within(within(canvasElement).getByRole("list", { name: "Project stages" }));
    await expect(group.getAllByRole("listitem")).toHaveLength(3);
    const image = group.getByRole("img", { name: "Build preview" });
    await waitFor(() => expect((image as HTMLImageElement).naturalWidth).toBeGreaterThan(0));
    await expect(image.getBoundingClientRect().width).toBeCloseTo(image.getBoundingClientRect().height, 1);
    await expect(image.getBoundingClientRect().bottom).toBeLessThan(
      group.getByText("Build").getBoundingClientRect().top,
    );
    await expect(group.getByRole("img", { name: "Ship preview" }).getBoundingClientRect().left).toBeGreaterThan(
      image.getBoundingClientRect().right,
    );
  },
};
const renderedLinkRef = fn();
const renderedLinkClick = fn();
export const NativeLink: Story = {
  args: { ref: fn(), onClick: fn((event: MouseEvent<HTMLDivElement>) => event.preventDefault()) },
  render: (args) => (
    <Item
      {...args}
      render={<a href="#project-notes" ref={renderedLinkRef} onClick={renderedLinkClick} />}
      variant="outline"
    >
      <ItemContent>
        <ItemTitle>Project notes</ItemTitle>
        <ItemDescription>Browse shared notes.</ItemDescription>
      </ItemContent>
    </Item>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "Project notes Browse shared notes." });
    await expect(link).toHaveAttribute("href", "#project-notes");
    await expect(args.ref).toHaveBeenCalledWith(link);
    await expect(renderedLinkRef).toHaveBeenCalledWith(link);
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
    await expect(renderedLinkClick).toHaveBeenCalledOnce();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

const stretchedLinkClick = fn((event: MouseEvent<HTMLAnchorElement>) => event.preventDefault());
const stretchedLinkPlay = fn();
export const StretchedLink: Story = {
  render: (args) => (
    <Item {...args} variant="outline">
      <ItemMedia variant="icon">
        <FileIcon aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          <ItemLink href="#voice-1" onClick={stretchedLinkClick}>
            Voice 1
          </ItemLink>
        </ItemTitle>
        <ItemDescription>11 h 42 min of speech</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" onClick={stretchedLinkPlay}>
          <PlayIcon aria-hidden="true" data-icon="inline-start" />
          Play sample
        </Button>
      </ItemActions>
    </Item>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "Voice 1" });
    await expect(link).toHaveAttribute("href", "#voice-1");

    // A tap anywhere on the row's text lands on the link; the row's button stays its own target.
    const centreOf = (element: Element): Element | null => {
      const box = element.getBoundingClientRect();
      return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    };
    await expect(centreOf(canvas.getByText("11 h 42 min of speech"))).toBe(link);
    const button = canvas.getByRole("button", { name: "Play sample" });
    await expect(centreOf(button)?.closest("button")).toBe(button);

    stretchedLinkClick.mockClear();
    stretchedLinkPlay.mockClear();
    await userEvent.click(button);
    await expect(stretchedLinkPlay).toHaveBeenCalledOnce();
    await expect(stretchedLinkClick).not.toHaveBeenCalled();

    await userEvent.tab({ shift: true });
    await expect(link).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(stretchedLinkClick).toHaveBeenCalledOnce();
  },
};

export const InteractiveCurrent: Story = {
  render: function Render() {
    const [current, setCurrent] = useState("first");
    return (
      <ItemGroup aria-label="Queue decisions">
        {(["first", "second"] as const).map((id) => (
          <div key={id} role="listitem">
            <Item
              size="xs"
              variant="outline"
              aria-current={current === id ? "true" : undefined}
              render={<button type="button" onClick={() => setCurrent(id)} />}
            >
              <ItemContent>
                <ItemTitle>{id === "first" ? "First decision" : "Second decision"}</ItemTitle>
              </ItemContent>
            </Item>
          </div>
        ))}
      </ItemGroup>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "First decision" });
    const second = canvas.getByRole("button", { name: "Second decision" });
    await expect(first).toHaveAttribute("aria-current", "true");
    await expect(getComputedStyle(first).borderTopStyle).toBe("solid");
    await expect(getComputedStyle(second).borderTopStyle).toBe("solid");
    await expect(getComputedStyle(first).borderTopColor).not.toBe(getComputedStyle(second).borderTopColor);
    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-current", "true");
    await expect(first).not.toHaveAttribute("aria-current");
  },
};

/** A current flush row uses a 3 px leading accent bar and primary tint without shifting its text column. */
export const FlushCurrent: Story = {
  render: function Render() {
    const [current, setCurrent] = useState("first");
    return (
      <ItemGroup aria-label="Reports">
        {(["first", "second"] as const).map((id) => (
          <div key={id} role="listitem">
            <Item
              size="xs"
              variant="flush"
              aria-current={current === id ? "true" : undefined}
              render={<button type="button" onClick={() => setCurrent(id)} />}
            >
              <ItemContent>
                <ItemTitle>{id === "first" ? "First report" : "Second report"}</ItemTitle>
                <ItemDescription>ink-wall · just now</ItemDescription>
              </ItemContent>
            </Item>
          </div>
        ))}
      </ItemGroup>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: /First report/ });
    const second = canvas.getByRole("button", { name: /Second report/ });
    await expect(first).toHaveAttribute("aria-current", "true");
    const firstStyle = getComputedStyle(first);
    const secondStyle = getComputedStyle(second);
    await expect(firstStyle.borderLeftWidth).toBe("3px");
    await expect(secondStyle.borderLeftWidth).toBe("3px");
    await expect(firstStyle.borderLeftColor).not.toBe(secondStyle.borderLeftColor);
    await expect(firstStyle.backgroundColor).not.toBe(secondStyle.backgroundColor);
    const firstLeft = canvas.getByText("First report").getBoundingClientRect().left;
    const secondLeft = canvas.getByText("Second report").getBoundingClientRect().left;
    await expect(Math.abs(firstLeft - secondLeft)).toBeLessThanOrEqual(0.5);
    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-current", "true");
    await expect(first).not.toHaveAttribute("aria-current");
  },
};

/** A wrapped title in a button row starts every line at the row's start edge, as in a non-interactive row. */
export const InteractiveWrappedTitle: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <Item size="xs" variant="outline" render={<button type="button" />}>
        <ItemContent>
          <ItemTitle wrap>Supply-chain vendor quotes and proofs of delivery for the hardware refresh</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ItemDescription>waiting 2 h</ItemDescription>
        </ItemActions>
      </Item>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const title = within(canvasElement).getByText(/^Supply-chain vendor quotes/);
    const range = document.createRange();
    range.selectNodeContents(title);
    const lines = Array.from(range.getClientRects()).filter((rect) => rect.width > 0);
    const starts = new Set(lines.map((rect) => Math.round(rect.top)));
    await expect(starts.size).toBeGreaterThan(1);
    const left = title.getBoundingClientRect().left;
    for (const line of lines) await expect(Math.abs(line.left - left)).toBeLessThan(1);
  },
};
export const InDropdown: Story = {
  render: function Render() {
    const [owner, setOwner] = useState("");
    return (
      <div className="flex flex-col items-start gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <UserIcon aria-hidden="true" data-icon="inline-start" />
            Choose owner
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setOwner("Alex")}>
                <Item size="xs">
                  <ItemMedia>
                    <Avatar size="sm">
                      <AvatarFallback>AG</AvatarFallback>
                    </Avatar>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Alex</ItemTitle>
                    <ItemDescription>Project owner</ItemDescription>
                  </ItemContent>
                </Item>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setOwner("Jordan")}>
                <Item size="xs">
                  <ItemMedia>
                    <Avatar size="sm">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Jordan</ItemTitle>
                    <ItemDescription>Project editor</ItemDescription>
                  </ItemContent>
                </Item>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <p>
          Selected owner: <output aria-label="Selected owner">{owner || "None"}</output>
        </p>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = await canvas.findByRole("button", { name: "Choose owner" });
    await userEvent.click(trigger);
    const alex = await body.findByRole("menuitem", { name: "AG Alex Project owner" });
    await waitFor(() => expect(alex).toBeVisible());
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect(body.getByRole("menuitem", { name: "JD Jordan Project editor" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status", { name: "Selected owner" })).toHaveTextContent("Jordan");
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

/** The row whose menu is open stays tinted, because the menu covers part of the rows it sits on. */
export const WithOpenMenu: Story = {
  parameters: { docs: { story: { inline: false, iframeHeight: 240 } } },
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      {["Cache policy", "Release notes"].map((name) => (
        <ContextMenu key={name}>
          <ContextMenuTrigger>
            <Item variant="outline" size="xs" data-testid={name} render={<a href="#item" />}>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
              </ItemContent>
            </Item>
          </ContextMenuTrigger>
          <ContextMenuContent aria-label={`Manage ${name}`}>
            <ContextMenuItem>Archive</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const open = canvas.getByTestId("Cache policy");
    const other = canvas.getByTestId("Release notes");
    await userEvent.pointer({ keys: "[MouseRight]", target: open });
    await within(document.body).findByRole("menu", { name: "Manage Cache policy" });
    await waitFor(() =>
      expect(getComputedStyle(open).backgroundColor).not.toBe(getComputedStyle(other).backgroundColor),
    );
  },
};
