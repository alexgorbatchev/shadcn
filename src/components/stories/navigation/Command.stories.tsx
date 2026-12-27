import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState, type ComponentProps } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import {
  AudioLinesIcon,
  CalendarIcon,
  ExternalLinkIcon,
  FilePlusIcon,
  FileSymlinkIcon,
  LifeBuoyIcon,
  SettingsIcon,
  TagsIcon,
  Trash2Icon,
  UserIcon,
} from "lucide-react";
import { DirectionProvider } from "../../DirectionProvider";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../Button";
import { DialogTrigger } from "../../Dialog";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../../command/Command";

const englishCommandCopy: Record<string, string> = {
  search: "Search commands",
  commands: "Commands",
  empty: "No results found.",
  workspace: "Workspace",
  create: "create",
  "new-file": "New file",
  delete: "Delete workspace",
  settings: "Settings",
  help: "Help",
  support: "Contact support",
  result: "Executed command",
  none: "None",
};

const arabicCommandCopy: Record<string, string> = {
  search: "البحث في الأوامر",
  commands: "الأوامر",
  empty: "لا توجد نتائج.",
  workspace: "مساحة العمل",
  create: "إنشاء",
  "new-file": "ملف جديد",
  delete: "حذف مساحة العمل",
  settings: "الإعدادات",
  help: "المساعدة",
  support: "الاتصال بالدعم",
  result: "الأمر المنفذ",
  none: "لا شيء",
};

function CommandExample({ args, isRtl = false }: { args: ComponentProps<typeof Command>; isRtl?: boolean }) {
  const copy = isRtl ? arabicCommandCopy : englishCommandCopy;
  const [action, setAction] = useState("");
  return (
    <div className="w-full max-w-80 space-y-2" lang={isRtl ? "ar" : undefined}>
      <Command {...args} className="border border-border" label={copy.search}>
        <CommandInput placeholder={copy.search} aria-label={copy.search} />
        <CommandList label={copy.commands}>
          <CommandEmpty>{copy.empty}</CommandEmpty>
          <CommandGroup heading={copy.workspace}>
            <CommandItem value="new-file" keywords={[copy.create]} onSelect={setAction} touchTarget>
              <FilePlusIcon aria-hidden="true" />
              {copy["new-file"]}
              <CommandShortcut>
                <bdi dir="ltr">Ctrl+N</bdi>
              </CommandShortcut>
            </CommandItem>
            <CommandItem value="delete" disabled>
              <Trash2Icon aria-hidden="true" />
              {copy.delete}
            </CommandItem>
            <CommandItem value="settings" onSelect={setAction}>
              <SettingsIcon aria-hidden="true" />
              {copy.settings}
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading={copy.help}>
            <CommandItem value="support" onSelect={setAction}>
              <LifeBuoyIcon aria-hidden="true" />
              {copy.support}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p>
        {copy.result}:{" "}
        <output aria-label={copy.result}>{isRtl ? (copy[action] ?? copy.none) : action || copy.none}</output>
      </p>
    </div>
  );
}

const meta: Meta<typeof Command> = {
  title: "@alexgorbatchev/shadcn/components/navigation/Command",
  component: Command,
  tags: ["autodocs", "test"],
  args: { loop: true },
  render: (args) => <CommandExample args={args} />,
};
export default meta;
type Story = StoryObj<typeof Command>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox", { name: "Search commands" });
    await userEvent.click(input);
    const first = canvas.getByRole("option", { name: "New file Ctrl+N" });
    const settings = canvas.getByRole("option", { name: "Settings" });
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(getComputedStyle(first).backgroundColor).not.toBe(getComputedStyle(settings).backgroundColor);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(canvas.getByLabelText("Executed command")).toHaveTextContent("settings");
    await userEvent.type(input, "create");
    await expect(canvas.getByRole("option", { name: "New file Ctrl+N" })).toBeVisible();
    await expect(canvas.queryByRole("option", { name: "Settings" })).toBeNull();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Executed command")).toHaveTextContent("new-file");
    await userEvent.clear(input);
    await userEvent.type(input, "no-such-command");
    await expect(canvas.getByText("No results found.")).toBeVisible();
  },
};
export const Compact: Story = {
  ...Default,
  args: { density: "compact" },
  play: async (context) => {
    const canvas = within(context.canvasElement);
    const first = canvas.getByRole("option", { name: "New file Ctrl+N" });
    const settings = canvas.getByRole("option", { name: "Settings" });
    const coarse = matchMedia("(pointer: coarse)").matches;
    await expect(first.getBoundingClientRect().height).toBe(coarse ? 44 : 20);
    await expect(settings.getBoundingClientRect().height).toBe(20);
    await Default.play?.(context);
    const input = canvas.getByRole("combobox", { name: "Search commands" });
    await expect(input.getBoundingClientRect().height).toBe(20);
  },
};
export const ExternalFiltering: Story = {
  args: { shouldFilter: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("combobox", { name: "Search commands" }), "create");
    await expect(canvas.getAllByRole("option")).toHaveLength(4);
    await userEvent.click(canvas.getByRole("option", { name: "Contact support" }));
    await expect(canvas.getByLabelText("Executed command")).toHaveTextContent("support");
  },
};
export const Dialog: Story = {
  render: function Render() {
    const [isOpen, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start" />
          Open command palette
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} density="compact" showCloseButton>
          <Command label="Search commands">
            <CommandInput />
            <CommandList>
              <CommandGroup heading="Workspace">
                <CommandItem value="settings" onSelect={() => setOpen(false)}>
                  Settings
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Open command palette" });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Command Palette" });
    const input = within(dialog).getByRole("combobox", { name: "Search commands" });
    await waitFor(() => expect(input).toHaveFocus());
    await expect(input.getBoundingClientRect().height).toBe(20);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("option", { name: "Settings" }));
    await waitFor(() => expect(body.queryByRole("dialog")).toBeNull());
  },
};

export const RightToLeft: Story = {
  render: (args) => <CommandExample args={args} isRtl />,
  decorators: [
    (Story) => (
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>
    ),
  ],
  play: async (context) => {
    const canvas = within(context.canvasElement);
    const option = canvas.getByRole("option", { name: "ملف جديد Ctrl+N" });
    const shortcut = option.querySelector<HTMLElement>('[data-slot="command-shortcut"]')!;
    await expect(shortcut.getBoundingClientRect().right).toBeLessThan(
      option.getBoundingClientRect().left + option.getBoundingClientRect().width / 2,
    );
    const input = canvas.getByRole("combobox", { name: arabicCommandCopy.search });
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(canvas.getByLabelText(arabicCommandCopy.result)).toHaveTextContent(arabicCommandCopy.settings);
    await userEvent.type(input, arabicCommandCopy.create);
    await expect(option).toBeVisible();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText(arabicCommandCopy.result)).toHaveTextContent(arabicCommandCopy["new-file"]);
    await userEvent.clear(input);
    await userEvent.type(input, "طباعة");
    await expect(canvas.getByText(arabicCommandCopy.empty)).toBeVisible();
  },
};

export const CheckedItem: Story = {
  render: function Render() {
    const [selection, setSelection] = useState("calendar");
    return (
      <div className="w-80 flex flex-col gap-4">
        <Command label="Choose a destination">
          <CommandInput aria-label="Find destination" />
          <CommandList label="Destinations">
            <CommandGroup heading="Navigation">
              <CommandItem value="calendar" data-checked={selection === "calendar"} onSelect={setSelection}>
                <span>Calendar</span>
              </CommandItem>
              <CommandItem value="settings" data-checked={selection === "settings"} onSelect={setSelection}>
                <span>Settings</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
        <output aria-label="Chosen destination">{selection}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const calendar = canvas.getByRole("option", { name: "Calendar" });
    const check = calendar.querySelector("svg")!;
    const label = calendar.querySelector("span")!;
    await expect(getComputedStyle(check).opacity).toBe("1");
    await expect(Math.abs(check.getBoundingClientRect().x - label.getBoundingClientRect().x)).toBeGreaterThan(100);
    await userEvent.click(canvas.getByRole("option", { name: "Settings" }));
    await expect(canvas.getByLabelText("Chosen destination")).toHaveTextContent("settings");
    await expect(getComputedStyle(check).opacity).toBe("0");
    await expect(getComputedStyle(canvas.getByRole("option", { name: "Settings" }).querySelector("svg")!).opacity).toBe(
      "1",
    );
  },
};
export const RightToLeftCheckedItem: Story = { ...CheckedItem, decorators: RightToLeft.decorators };

export const Shortcuts: Story = {
  render: function Render() {
    const [isOpen, setOpen] = useState(false);
    const [action, setAction] = useState("None");
    return (
      <div className="flex flex-col items-start gap-3">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start" />
          Open account commands
        </Button>
        <CommandDialog
          open={isOpen}
          onOpenChange={setOpen}
          title="Account commands"
          description="Choose an account action."
          showCloseButton
        >
          <Command label="Account actions">
            <CommandInput />
            <CommandList label="Account actions">
              <CommandEmpty>No account actions.</CommandEmpty>
              <CommandGroup heading="Account">
                <CommandItem
                  value="profile"
                  onSelect={(value) => {
                    setAction(value === "settings" ? "Settings" : "Profile");
                    setOpen(false);
                  }}
                >
                  <UserIcon aria-hidden="true" />
                  <span>Profile</span>
                  <CommandShortcut>Ctrl+P</CommandShortcut>
                </CommandItem>
                <CommandItem
                  value="settings"
                  onSelect={(value) => {
                    setAction(value === "settings" ? "Settings" : "Profile");
                    setOpen(false);
                  }}
                >
                  <SettingsIcon aria-hidden="true" />
                  <span>Settings</span>
                  <CommandShortcut>Ctrl+S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
        <p>
          Last command: <output aria-label="Account command">{action}</output>
        </p>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Open account commands" });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Account commands" });
    const input = within(dialog).getByRole("combobox", { name: "Account actions" });
    await waitFor(() => expect(input).toHaveFocus());
    const close = within(dialog).getByRole("button", { name: "Close" });
    const field = input.closest('[data-slot="input-group"]')!;
    await waitFor(() => {
      const fieldBounds = field.getBoundingClientRect(),
        closeBounds = close.getBoundingClientRect();
      const separation: Record<string, number> = {
        ltr: closeBounds.left - fieldBounds.right,
        rtl: fieldBounds.left - closeBounds.right,
      };
      expect(separation[getComputedStyle(input).direction]).toBeGreaterThanOrEqual(4);
      expect(closeBounds.top + closeBounds.bottom).toBeCloseTo(fieldBounds.top + fieldBounds.bottom, 0);
    });
    const profile = within(dialog).getByRole("option", { name: "Profile Ctrl+P" });
    await expect(profile.querySelector("svg")!.getBoundingClientRect().width).toBe(16);
    const shortcut = profile.querySelector<HTMLElement>('[data-slot="command-shortcut"]')!;
    const direction = getComputedStyle(profile).direction;
    const edge: Record<string, number> = {
      ltr: profile.getBoundingClientRect().right - shortcut.getBoundingClientRect().right,
      rtl: shortcut.getBoundingClientRect().left - profile.getBoundingClientRect().left,
    };
    await expect(edge[direction]).toBeLessThanOrEqual(10);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(canvas.getByLabelText("Account command")).toHaveTextContent("Settings");
    await expect(trigger).toHaveFocus();
  },
};
export const RightToLeftShortcuts: Story = { ...Shortcuts, decorators: RightToLeft.decorators };

export const Groups: Story = {
  render: function Render() {
    const [isOpen, setOpen] = useState(false),
      [action, setAction] = useState("None");
    return (
      <div className="flex flex-col items-start gap-4">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start" />
          Open grouped commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Grouped commands">
          <Command label="Grouped actions">
            <CommandInput />
            <CommandList label="Grouped actions">
              <CommandEmpty>No grouped actions.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem value="calendar" onSelect={setAction}>
                  <CalendarIcon aria-hidden="true" />
                  Calendar
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem value="profile" onSelect={setAction}>
                  <UserIcon aria-hidden="true" />
                  Profile
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
        <output aria-label="Grouped command">{action}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Open grouped commands" });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Grouped commands" });
    const input = within(dialog).getByRole("combobox", { name: "Grouped actions" });
    await waitFor(() => expect(input).toHaveFocus());
    await waitFor(() => expect(within(dialog).getByRole("group", { name: "Suggestions" })).toBeVisible());
    await waitFor(() => expect(within(dialog).getByRole("group", { name: "Settings" })).toBeVisible());
    await userEvent.type(input, "profile");
    await waitFor(() => expect(within(dialog).queryByRole("group", { name: "Suggestions" })).toBeNull());
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Grouped command")).toHaveTextContent("profile");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};
export const RightToLeftGroups: Story = { ...Groups, decorators: RightToLeft.decorators };

export const Scrollable: Story = {
  render: function Render() {
    const [isOpen, setOpen] = useState(false),
      [action, setAction] = useState("None");
    return (
      <div className="flex flex-col items-start gap-4">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start" />
          Open project commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Project commands">
          <Command label="Project actions">
            <CommandInput />
            <CommandList label="Project actions">
              <CommandEmpty>No project actions.</CommandEmpty>
              <CommandGroup heading="Projects">
                {Array.from({ length: 40 }, (_, index) => (
                  <CommandItem key={index} value={`project-${index + 1}`} onSelect={setAction}>
                    Project {index + 1}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
        <output aria-label="Project command">{action}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Open project commands" });
    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Project commands" });
    const input = within(dialog).getByRole("combobox", { name: "Project actions" });
    await waitFor(() => expect(input).toHaveFocus());
    const list = within(dialog).getByRole("listbox", { name: "Project actions" });
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
    // A long list grows to 28rem or 60% of the viewport, whichever is smaller, so a palette shows more than seven
    // rows on a desktop window without leaving the screen on a phone.
    const rem = Number.parseFloat(getComputedStyle(list.ownerDocument.documentElement).fontSize);
    const expectedHeight = Math.min(28 * rem, 0.6 * window.innerHeight);
    await expect(list.getBoundingClientRect().height).toBeCloseTo(expectedHeight, 0);
    await userEvent.keyboard("{End}");
    const last = within(dialog).getByRole("option", { name: "Project 40" });
    await waitFor(() => expect(last).toHaveAttribute("aria-selected", "true"));
    await waitFor(() => expect(list.scrollTop).toBeGreaterThan(0));
    await expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(list.getBoundingClientRect().bottom + 1);
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Project command")).toHaveTextContent("project-40");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};
export const RightToLeftScrollable: Story = { ...Scrollable, decorators: RightToLeft.decorators };

export const Payload: Story = {
  render: function Render() {
    const [handle] = useState(() => DialogPrimitive.createHandle<string>());
    const [selected, setSelected] = useState("None");
    return (
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-wrap gap-control-gap">
          <DialogTrigger handle={handle} payload="Alex" render={<Button />}>
            <UserIcon data-icon="inline-start" />
            Commands for Alex
          </DialogTrigger>
          <DialogTrigger handle={handle} payload="Blair" render={<Button />}>
            <UserIcon data-icon="inline-start" />
            Commands for Blair
          </DialogTrigger>
          <Button onClick={() => handle.openWithPayload("Casey")}>
            <UserIcon data-icon="inline-start" />
            Commands for Casey
          </Button>
        </div>
        <CommandDialog handle={handle} title="Account commands" showCloseButton>
          {({ payload }) => (
            <Command label="Payload actions">
              <CommandInput />
              <CommandList>
                <CommandGroup heading={payload?.toUpperCase()}>
                  <CommandItem
                    value="profile"
                    onSelect={() => {
                      setSelected(`Profile for ${payload?.toUpperCase()}`);
                      handle.close();
                    }}
                  >
                    View profile for {payload}
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          )}
        </CommandDialog>
        <p>
          Result: <output aria-label="Payload command">{selected}</output>
        </p>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const alex = canvas.getByRole("button", { name: "Commands for Alex" });
    await userEvent.click(alex);
    let dialog = await body.findByRole("dialog", { name: "Account commands" });
    await waitFor(() => expect(within(dialog).getByRole("option", { name: "View profile for Alex" })).toBeVisible());
    await waitFor(() => expect(within(dialog).getByRole("combobox", { name: "Payload actions" })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(canvas.getByLabelText("Payload command")).toHaveTextContent("Profile for ALEX");
    await waitFor(() => expect(alex).toHaveFocus());
    const blair = canvas.getByRole("button", { name: "Commands for Blair" });
    await userEvent.click(blair);
    dialog = await body.findByRole("dialog", { name: "Account commands" });
    await waitFor(() => expect(within(dialog).getByRole("option", { name: "View profile for Blair" })).toBeVisible());
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(blair).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Commands for Casey" }));
    dialog = await body.findByRole("dialog", { name: "Account commands" });
    const input = within(dialog).getByRole("combobox", { name: "Payload actions" });
    await waitFor(() => expect(input).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(canvas.getByLabelText("Payload command")).toHaveTextContent("Profile for CASEY");
  },
};
export const RightToLeftPayload: Story = { ...Payload, decorators: RightToLeft.decorators };

export const DisabledReasons: Story = {
  args: { loop: false },
  render: function Render(args) {
    const [action, setAction] = useState("None");
    const [announced, setAnnounced] = useState("");
    return (
      <div className="w-full max-w-80 space-y-3">
        <Command {...args} className="border border-border" label="Search commands">
          <CommandInput placeholder="Search commands" aria-label="Search commands" />
          <CommandList label="Commands">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Commands for 2 tracks">
              <CommandItem value="analyze" onSelect={() => setAction("Analyze")}>
                <AudioLinesIcon aria-hidden="true" />
                Analyze…
              </CommandItem>
              <CommandItem
                value="move"
                keywords={["relocate"]}
                disabledReason="One track only"
                onSelect={setAction}
                onDisabledSelect={() => setAnnounced("One track only")}
              >
                <FileSymlinkIcon aria-hidden="true" />
                Move audio file…<CommandShortcut>M</CommandShortcut>
              </CommandItem>
              <CommandItem value="delete" disabled>
                <Trash2Icon aria-hidden="true" />
                Delete workspace
              </CommandItem>
              <CommandItem value="tags" onSelect={() => setAction("Tags")}>
                <TagsIcon aria-hidden="true" />
                Tags…
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
        <div className="space-y-1">
          <p>
            Last command: <output aria-label="Executed command">{action}</output>
          </p>
          <p>
            Unavailable command: <output aria-label="Announced reason">{announced || "None"}</output>
          </p>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const move = canvas.getByRole("option", { name: /Move audio file/ });
    await expect(move).toHaveAttribute("aria-disabled", "true");
    await expect(move).toHaveAccessibleDescription("One track only");
    await expect(canvas.getByText("One track only")).toBeVisible();
    const shortcut = move.querySelector<HTMLElement>('[data-slot="command-shortcut"]')!;
    // The shortcut belongs to the label's line, above the reason.
    const label = canvas.getByText("Move audio file…");
    await expect(
      Math.abs(shortcut.getBoundingClientRect().bottom - label.getBoundingClientRect().bottom),
    ).toBeLessThanOrEqual(1);
    await userEvent.click(canvas.getByRole("combobox", { name: "Search commands" }));
    await expect(canvas.getByRole("option", { name: "Analyze…" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}");
    await expect(move).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Executed command")).toHaveTextContent("None");
    await expect(canvas.getByLabelText("Announced reason")).toHaveTextContent("One track only");
    // Disabled items without a reason stay skipped.
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("option", { name: "Tags…" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("option", { name: "Tags…" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Home}");
    await expect(canvas.getByRole("option", { name: "Analyze…" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{End}{ArrowUp}");
    await expect(move).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await expect(canvas.getByRole("option", { name: "Analyze…" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Executed command")).toHaveTextContent("Analyze");
    await userEvent.click(move);
    await expect(canvas.getByLabelText("Executed command")).toHaveTextContent("Analyze");
    await userEvent.type(canvas.getByRole("combobox", { name: "Search commands" }), "relocate");
    await waitFor(() => expect(canvas.getAllByRole("option")).toHaveLength(1));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("option", { name: /Move audio file/ })).toHaveAttribute("aria-selected", "true");
  },
};

export const LoopingDisabledReasons: Story = {
  ...DisabledReasons,
  args: { loop: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", { name: "Search commands" }));
    await userEvent.keyboard("{ArrowUp}");
    await expect(canvas.getByRole("option", { name: "Tags…" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("option", { name: "Analyze…" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Alt>}{ArrowDown}{/Alt}");
  },
};

export const WideDialog: Story = {
  render: function Render() {
    const [isOpen, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start" />
          Open wide palette
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} size="wide" title="Wide palette">
          <Command label="Wide commands">
            <CommandInput placeholder="Find a page…" aria-label="Find a page…" />
            <CommandList>
              <CommandGroup heading="Pages">
                <CommandItem value="interview" onSelect={() => setOpen(false)}>
                  Interview 35 — Ines
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Open wide palette" }));
    const dialog = await body.findByRole("dialog", { name: "Wide palette" });
    await waitFor(() => expect(dialog.getBoundingClientRect().width).toBeGreaterThan(420));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};
