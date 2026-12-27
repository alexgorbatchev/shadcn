# Command

Story: @alexgorbatchev/shadcn/components/navigation/Command
Source: src/components/stories/navigation/Command.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/Command.stories.tsx)

## Public imports

```tsx
import { DirectionProvider, Button, DialogTrigger } from "@alexgorbatchev/shadcn";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@alexgorbatchev/shadcn/command";
```

## Supporting imports

```tsx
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
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Command
```

## Default args

```tsx
{ loop: true }
```

## Default render

```tsx
(args) => <CommandExample args={args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### ExternalFiltering

```tsx
{
    args: { shouldFilter: false }
}
```

### Dialog

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false);
        return (<>
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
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
      </>);
    }
}
```

### RightToLeft

```tsx
{
    render: (args) => <CommandExample args={args} isRtl/>,
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### CheckedItem

```tsx
{
    render: function Render() {
        const [selection, setSelection] = useState("calendar");
        return (<div className="w-80 flex flex-col gap-4">
        <Command label="Choose a destination">
          <CommandInput aria-label="Find destination"/>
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
      </div>);
    }
}
```

### RightToLeftCheckedItem

```tsx
{
    render: function Render() {
        const [selection, setSelection] = useState("calendar");
        return (<div className="w-80 flex flex-col gap-4">
        <Command label="Choose a destination">
          <CommandInput aria-label="Find destination"/>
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
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### Shortcuts

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false);
        const [action, setAction] = useState("None");
        return (<div className="flex flex-col items-start gap-3">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open account commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Account commands" description="Choose an account action." showCloseButton>
          <Command label="Account actions">
            <CommandInput />
            <CommandList label="Account actions">
              <CommandEmpty>No account actions.</CommandEmpty>
              <CommandGroup heading="Account">
                <CommandItem value="profile" onSelect={(value) => {
                setAction(value === "settings" ? "Settings" : "Profile");
                setOpen(false);
            }}>
                  <UserIcon aria-hidden="true"/>
                  <span>Profile</span>
                  <CommandShortcut>Ctrl+P</CommandShortcut>
                </CommandItem>
                <CommandItem value="settings" onSelect={(value) => {
                setAction(value === "settings" ? "Settings" : "Profile");
                setOpen(false);
            }}>
                  <SettingsIcon aria-hidden="true"/>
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
      </div>);
    }
}
```

### RightToLeftShortcuts

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false);
        const [action, setAction] = useState("None");
        return (<div className="flex flex-col items-start gap-3">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open account commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Account commands" description="Choose an account action." showCloseButton>
          <Command label="Account actions">
            <CommandInput />
            <CommandList label="Account actions">
              <CommandEmpty>No account actions.</CommandEmpty>
              <CommandGroup heading="Account">
                <CommandItem value="profile" onSelect={(value) => {
                setAction(value === "settings" ? "Settings" : "Profile");
                setOpen(false);
            }}>
                  <UserIcon aria-hidden="true"/>
                  <span>Profile</span>
                  <CommandShortcut>Ctrl+P</CommandShortcut>
                </CommandItem>
                <CommandItem value="settings" onSelect={(value) => {
                setAction(value === "settings" ? "Settings" : "Profile");
                setOpen(false);
            }}>
                  <SettingsIcon aria-hidden="true"/>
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
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### Groups

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false), [action, setAction] = useState("None");
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open grouped commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Grouped commands">
          <Command label="Grouped actions">
            <CommandInput />
            <CommandList label="Grouped actions">
              <CommandEmpty>No grouped actions.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem value="calendar" onSelect={setAction}>
                  <CalendarIcon aria-hidden="true"/>
                  Calendar
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem value="profile" onSelect={setAction}>
                  <UserIcon aria-hidden="true"/>
                  Profile
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
        <output aria-label="Grouped command">{action}</output>
      </div>);
    }
}
```

### RightToLeftGroups

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false), [action, setAction] = useState("None");
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open grouped commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Grouped commands">
          <Command label="Grouped actions">
            <CommandInput />
            <CommandList label="Grouped actions">
              <CommandEmpty>No grouped actions.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem value="calendar" onSelect={setAction}>
                  <CalendarIcon aria-hidden="true"/>
                  Calendar
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem value="profile" onSelect={setAction}>
                  <UserIcon aria-hidden="true"/>
                  Profile
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
        <output aria-label="Grouped command">{action}</output>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### Scrollable

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false), [action, setAction] = useState("None");
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open project commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Project commands">
          <Command label="Project actions">
            <CommandInput />
            <CommandList label="Project actions">
              <CommandEmpty>No project actions.</CommandEmpty>
              <CommandGroup heading="Projects">
                {Array.from({ length: 40 }, (_, index) => (<CommandItem key={index} value={`project-${index + 1}`} onSelect={setAction}>
                    Project {index + 1}
                  </CommandItem>))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
        <output aria-label="Project command">{action}</output>
      </div>);
    }
}
```

### RightToLeftScrollable

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false), [action, setAction] = useState("None");
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open project commands
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} title="Project commands">
          <Command label="Project actions">
            <CommandInput />
            <CommandList label="Project actions">
              <CommandEmpty>No project actions.</CommandEmpty>
              <CommandGroup heading="Projects">
                {Array.from({ length: 40 }, (_, index) => (<CommandItem key={index} value={`project-${index + 1}`} onSelect={setAction}>
                    Project {index + 1}
                  </CommandItem>))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
        <output aria-label="Project command">{action}</output>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### Payload

```tsx
{
    render: function Render() {
        const [handle] = useState(() => DialogPrimitive.createHandle<string>());
        const [selected, setSelected] = useState("None");
        return (<div className="flex flex-col items-start gap-3">
        <div className="flex flex-wrap gap-control-gap">
          <DialogTrigger handle={handle} payload="Alex" render={<Button />}>
            <UserIcon data-icon="inline-start"/>
            Commands for Alex
          </DialogTrigger>
          <DialogTrigger handle={handle} payload="Blair" render={<Button />}>
            <UserIcon data-icon="inline-start"/>
            Commands for Blair
          </DialogTrigger>
          <Button onClick={() => handle.openWithPayload("Casey")}>
            <UserIcon data-icon="inline-start"/>
            Commands for Casey
          </Button>
        </div>
        <CommandDialog handle={handle} title="Account commands" showCloseButton>
          {({ payload }) => (<Command label="Payload actions">
              <CommandInput />
              <CommandList>
                <CommandGroup heading={payload?.toUpperCase()}>
                  <CommandItem value="profile" onSelect={() => {
                    setSelected(`Profile for ${payload?.toUpperCase()}`);
                    handle.close();
                }}>
                    View profile for {payload}
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>)}
        </CommandDialog>
        <p>
          Result: <output aria-label="Payload command">{selected}</output>
        </p>
      </div>);
    }
}
```

### RightToLeftPayload

```tsx
{
    render: function Render() {
        const [handle] = useState(() => DialogPrimitive.createHandle<string>());
        const [selected, setSelected] = useState("None");
        return (<div className="flex flex-col items-start gap-3">
        <div className="flex flex-wrap gap-control-gap">
          <DialogTrigger handle={handle} payload="Alex" render={<Button />}>
            <UserIcon data-icon="inline-start"/>
            Commands for Alex
          </DialogTrigger>
          <DialogTrigger handle={handle} payload="Blair" render={<Button />}>
            <UserIcon data-icon="inline-start"/>
            Commands for Blair
          </DialogTrigger>
          <Button onClick={() => handle.openWithPayload("Casey")}>
            <UserIcon data-icon="inline-start"/>
            Commands for Casey
          </Button>
        </div>
        <CommandDialog handle={handle} title="Account commands" showCloseButton>
          {({ payload }) => (<Command label="Payload actions">
              <CommandInput />
              <CommandList>
                <CommandGroup heading={payload?.toUpperCase()}>
                  <CommandItem value="profile" onSelect={() => {
                    setSelected(`Profile for ${payload?.toUpperCase()}`);
                    handle.close();
                }}>
                    View profile for {payload}
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>)}
        </CommandDialog>
        <p>
          Result: <output aria-label="Payload command">{selected}</output>
        </p>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### DisabledReasons

```tsx
{
    args: { loop: false },
    render: function Render(args) {
        const [action, setAction] = useState("None");
        const [announced, setAnnounced] = useState("");
        return (<div className="w-full max-w-80 space-y-3">
        <Command {...args} className="border border-border" label="Search commands">
          <CommandInput placeholder="Search commands" aria-label="Search commands"/>
          <CommandList label="Commands">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Commands for 2 tracks">
              <CommandItem value="analyze" onSelect={() => setAction("Analyze")}>
                <AudioLinesIcon aria-hidden="true"/>
                Analyze…
              </CommandItem>
              <CommandItem value="move" keywords={["relocate"]} disabledReason="One track only" onSelect={setAction} onDisabledSelect={() => setAnnounced("One track only")}>
                <FileSymlinkIcon aria-hidden="true"/>
                Move audio file…<CommandShortcut>M</CommandShortcut>
              </CommandItem>
              <CommandItem value="delete" disabled>
                <Trash2Icon aria-hidden="true"/>
                Delete workspace
              </CommandItem>
              <CommandItem value="tags" onSelect={() => setAction("Tags")}>
                <TagsIcon aria-hidden="true"/>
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
      </div>);
    }
}
```

### LoopingDisabledReasons

```tsx
{
    args: { loop: true },
    render: function Render(args) {
        const [action, setAction] = useState("None");
        const [announced, setAnnounced] = useState("");
        return (<div className="w-full max-w-80 space-y-3">
        <Command {...args} className="border border-border" label="Search commands">
          <CommandInput placeholder="Search commands" aria-label="Search commands"/>
          <CommandList label="Commands">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Commands for 2 tracks">
              <CommandItem value="analyze" onSelect={() => setAction("Analyze")}>
                <AudioLinesIcon aria-hidden="true"/>
                Analyze…
              </CommandItem>
              <CommandItem value="move" keywords={["relocate"]} disabledReason="One track only" onSelect={setAction} onDisabledSelect={() => setAnnounced("One track only")}>
                <FileSymlinkIcon aria-hidden="true"/>
                Move audio file…<CommandShortcut>M</CommandShortcut>
              </CommandItem>
              <CommandItem value="delete" disabled>
                <Trash2Icon aria-hidden="true"/>
                Delete workspace
              </CommandItem>
              <CommandItem value="tags" onSelect={() => setAction("Tags")}>
                <TagsIcon aria-hidden="true"/>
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
      </div>);
    }
}
```

### WideDialog

```tsx
{
    render: function Render() {
        const [isOpen, setOpen] = useState(false);
        return (<>
        <Button onClick={() => setOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open wide palette
        </Button>
        <CommandDialog open={isOpen} onOpenChange={setOpen} size="wide" title="Wide palette">
          <Command label="Wide commands">
            <CommandInput placeholder="Find a page…" aria-label="Find a page…"/>
            <CommandList>
              <CommandGroup heading="Pages">
                <CommandItem value="interview" onSelect={() => setOpen(false)}>
                  Interview 35 — Ines
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>);
    }
}
```
