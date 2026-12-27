# DropdownMenu

Story: @alexgorbatchev/shadcn/components/navigation/DropdownMenu
Source: src/components/stories/navigation/DropdownMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/DropdownMenu.stories.tsx)

## Public imports

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, MenuEmpty, MenuFilterProvider, MenuInput, MenuList, type MenuPoint, Button, DirectionProvider, Avatar, AvatarImage, AvatarFallback } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type KeyboardEvent, type ReactElement } from "react";
import {
  AudioLinesIcon,
  BellIcon,
  FileSymlinkIcon,
  Building2Icon,
  CreditCardIcon,
  FileIcon,
  LogOutIcon,
  MailIcon,
  MenuIcon,
  MessageSquareIcon,
  SaveIcon,
  SettingsIcon,
  TrashIcon,
  WalletIcon,
} from "lucide-react";
```

## React example

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@alexgorbatchev/shadcn";
import { MenuIcon } from "lucide-react";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <MenuIcon data-icon="inline-start" />
        Choose a workspace action
      </DropdownMenuTrigger>
      <DropdownMenuContent width="anchor">
        <DropdownMenuGroup>
          <DropdownMenuItem>Open</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
}
```

## Default component

```tsx
DropdownMenu
```

## Default render

```tsx
(args) => (<DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline"/>}>
        <MenuIcon data-icon="inline-start"/>
        Project menu
      </DropdownMenuTrigger>
      <DropdownMenuContent className={contentClassName}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className={labelClassName}>Project</DropdownMenuLabel>
          <DropdownMenuItem className={itemClassName} onClick={onSelect}>
            Open<DropdownMenuShortcut>⌘O</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className={subTriggerClassName}>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent className={subContentClassName}>
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={onSelect}>Copy link</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className={separatorClassName}/>
        <DropdownMenuGroup>
          <DropdownMenuCheckboxItem className={checkboxClassName} defaultChecked>
            Notifications
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="daily">
          <DropdownMenuRadioItem value="daily">Daily</DropdownMenuRadioItem>
          <DropdownMenuRadioItem className={radioClassName} value="weekly">
            Weekly
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onClick={onSelect}>
            Delete project
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### AnchorWidth

```tsx
{
    render: () => (<DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline"/>}>
        <MenuIcon data-icon="inline-start"/>
        Choose a workspace action
      </DropdownMenuTrigger>
      <DropdownMenuContent width="anchor">
        <DropdownMenuGroup>
          <DropdownMenuItem>Open</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>)
}
```

### IconTriggerContentWidth

```tsx
{
    render: () => (<DropdownMenu>
      <DropdownMenuTrigger render={<Button size="icon-sm" aria-label="Track actions"/>}>
        <FileIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>Remove from collection…</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>)
}
```

### Default

```tsx
{}
```

### Open

```tsx
{
    args: { defaultOpen: true }
}
```

### RightToLeft

```tsx
{
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### RightToLeftSubmenu

```tsx
{
    decorators: RightToLeft.decorators
}
```

### RightToLeftInset

```tsx
{
    decorators: RightToLeft.decorators,
    render: (args) => (<DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline"/>}>
        <MenuIcon data-icon="inline-start"/>
        Inset menu
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel inset>Document actions</DropdownMenuLabel>
          <DropdownMenuItem inset>
            New document<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger inset>Share document</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuGroup>
                <DropdownMenuItem>Copy document link</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>)
}
```

### Payload

```tsx
{
    render: () => (<DropdownMenu<string>>
      {({ payload }) => (<>
          <DropdownMenuTrigger<string> payload="Project alpha" render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            Alpha actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{payload?.toUpperCase()}</DropdownMenuLabel>
              <DropdownMenuItem>Open project</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </>)}
    </DropdownMenu>)
}
```

### Checkboxes

```tsx
{
    render: () => <NotificationMenu />
}
```

### CheckboxIcons

```tsx
{
    render: () => <NotificationMenu hasIcons/>
}
```

### RightToLeftCheckboxIcons

```tsx
{
    render: () => <NotificationMenu hasIcons/>,
    decorators: RightToLeft.decorators
}
```

### RadioGroup

```tsx
{
    render: () => <PaymentMenu />
}
```

### RadioIcons

```tsx
{
    render: () => <PaymentMenu hasIcons/>
}
```

### RightToLeftRadioIcons

```tsx
{
    render: () => <PaymentMenu hasIcons/>,
    decorators: RightToLeft.decorators
}
```

### Icons

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("No action");
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            File actions
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>File</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Created")}>
                <FileIcon aria-hidden="true"/>
                New file<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setAction("Saved")}>
                <SaveIcon aria-hidden="true"/>
                Save<DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="File action">{action}</output>
      </div>);
    }
}
```

### RightToLeftIcons

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("No action");
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            File actions
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>File</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Created")}>
                <FileIcon aria-hidden="true"/>
                New file<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setAction("Saved")}>
                <SaveIcon aria-hidden="true"/>
                Save<DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="File action">{action}</output>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### Destructive

```tsx
{
    render: function Render() {
        const [isPresent, setIsPresent] = useState(true);
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            Draft actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Discard draft</DropdownMenuLabel>
              <DropdownMenuItem variant="destructive" disabled={!isPresent} onClick={() => setIsPresent(false)}>
                <TrashIcon aria-hidden="true"/>
                Discard draft
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="Draft status">{isPresent ? "Draft available" : "Draft discarded"}</output>
      </div>);
    }
}
```

### AvatarAccount

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("Signed in");
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="Account menu" render={<Button variant="ghost" size="icon"/>}>
            <Avatar size="control">
              <AvatarImage src={fixture_avatarImage} alt="Alex"/>
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Alex</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Account settings opened")}>
                <SettingsIcon aria-hidden="true"/>
                Account settings
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setAction("Signed out")}>
                <LogOutIcon aria-hidden="true"/>
                Sign out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="Account status">{action}</output>
      </div>);
    }
}
```

### RightToLeftAvatarAccount

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("Signed in");
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="Account menu" render={<Button variant="ghost" size="icon"/>}>
            <Avatar size="control">
              <AvatarImage src={fixture_avatarImage} alt="Alex"/>
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Alex</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Account settings opened")}>
                <SettingsIcon aria-hidden="true"/>
                Account settings
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setAction("Signed out")}>
                <LogOutIcon aria-hidden="true"/>
                Sign out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="Account status">{action}</output>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### Complex

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("No action");
        const [sidebar, setSidebar] = useState(true);
        const [theme, setTheme] = useState("light");
        const [push, setPush] = useState(false);
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            Workspace actions
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>File</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Created")}>
                <FileIcon aria-hidden="true"/>
                New file<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Recent projects</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Recent</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => setAction("Alpha opened")}>Alpha</DropdownMenuItem>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>More projects</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuGroup>
                          <DropdownMenuItem onClick={() => setAction("Gamma opened")}>Gamma</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>View</DropdownMenuLabel>
              <DropdownMenuCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
                Show sidebar
              </DropdownMenuCheckboxItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Theme</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <SettingsIcon aria-hidden="true"/>
                  Settings
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <BellIcon aria-hidden="true"/>
                        Notifications
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuGroup>
                          <DropdownMenuCheckboxItem checked={push} onCheckedChange={setPush}>
                            <BellIcon aria-hidden="true"/>
                            Push notifications
                          </DropdownMenuCheckboxItem>
                        </DropdownMenuGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Last action">{action}</output>
          </p>
          <p>
            Sidebar: <output aria-label="Sidebar">{sidebar ? "Shown" : "Hidden"}</output>
          </p>
          <p>
            Theme:{" "}
            <output aria-label="Theme" className="capitalize">
              {theme}
            </output>
          </p>
          <p>
            Push notifications: <output aria-label="Push notifications">{push ? "On" : "Off"}</output>
          </p>
        </div>
      </div>);
    }
}
```

### RightToLeftComplex

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("No action");
        const [sidebar, setSidebar] = useState(true);
        const [theme, setTheme] = useState("light");
        const [push, setPush] = useState(false);
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            Workspace actions
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>File</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Created")}>
                <FileIcon aria-hidden="true"/>
                New file<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Recent projects</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Recent</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => setAction("Alpha opened")}>Alpha</DropdownMenuItem>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>More projects</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuGroup>
                          <DropdownMenuItem onClick={() => setAction("Gamma opened")}>Gamma</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>View</DropdownMenuLabel>
              <DropdownMenuCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
                Show sidebar
              </DropdownMenuCheckboxItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Theme</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <SettingsIcon aria-hidden="true"/>
                  Settings
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <BellIcon aria-hidden="true"/>
                        Notifications
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuGroup>
                          <DropdownMenuCheckboxItem checked={push} onCheckedChange={setPush}>
                            <BellIcon aria-hidden="true"/>
                            Push notifications
                          </DropdownMenuCheckboxItem>
                        </DropdownMenuGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Last action">{action}</output>
          </p>
          <p>
            Sidebar: <output aria-label="Sidebar">{sidebar ? "Shown" : "Hidden"}</output>
          </p>
          <p>
            Theme:{" "}
            <output aria-label="Theme" className="capitalize">
              {theme}
            </output>
          </p>
          <p>
            Push notifications: <output aria-label="Push notifications">{push ? "On" : "Off"}</output>
          </p>
        </div>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### DisabledReasons

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("None");
        const [attempts, setAttempts] = useState(0);
        return (<div className="flex flex-col items-start gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            Track actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setAction("Edit")}>
                <FileIcon />
                Edit track info…
              </DropdownMenuItem>
              <DropdownMenuItem disabledReason="One track only" onClick={() => setAction("Move")} onDisabledSelect={() => setAttempts((current) => current + 1)}>
                <FileSymlinkIcon aria-hidden="true"/>
                Move audio file…
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setAction("Analyze")}>
                <AudioLinesIcon aria-hidden="true"/>
                Analyze…
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Menu action">{action}</output>
          </p>
          <p>
            Unavailable command:{" "}
            <output aria-label="Announcements" className="inline-block">
              {attempts ? `One track only (${attempts})` : "None"}
            </output>
          </p>
        </div>
      </div>);
    }
}
```

### Descriptions

```tsx
{
    render: function Render() {
        const [action, setAction] = useState("None");
        return (<div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <MenuIcon data-icon="inline-start"/>
            Track actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem description="writes into the files" onClick={() => setAction("File tags")}>
                <FileIcon />
                File tags…
              </DropdownMenuItem>
              <DropdownMenuItem description="moves the file" disabledReason="One track only">
                <FileSymlinkIcon aria-hidden="true"/>
                Move audio file…
              </DropdownMenuItem>
              <DropdownMenuItem description="reads the audio again">
                <AudioLinesIcon aria-hidden="true"/>
                Analyze…
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="Menu action">{action}</output>
      </div>);
    }
}
```

### AtPoint

```tsx
{
    render: function Render() {
        const [point, setPoint] = useState<MenuPoint>();
        const [row, setRow] = useState<string>();
        return (<div className="flex flex-col gap-1">
        {["Alpha", "Bravo", "Charlie"].map((name) => (<div key={name} role="button" tabIndex={0} className="rounded-sm border border-border px-2 py-1" onContextMenu={(event) => {
                    event.preventDefault();
                    setRow(name);
                    setPoint({ clientX: event.clientX, clientY: event.clientY });
                }}>
            {name}
          </div>))}
        <DropdownMenu open={point !== undefined} onOpenChange={(isOpen) => !isOpen && setPoint(undefined)}>
          <DropdownMenuContent point={point} aria-label={`Actions for ${row ?? "row"}`}>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{row}</DropdownMenuLabel>
              <DropdownMenuItem>Open</DropdownMenuItem>
              <DropdownMenuItem>Rename</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>);
    }
}
```

### AtRowFromKeyboard

```tsx
{
    render: function Render() {
        const [point, setPoint] = useState<MenuPoint>();
        const [row, setRow] = useState<string>();
        const openAt = (name: string, element: HTMLElement) => {
            const rect = element.getBoundingClientRect();
            setRow(name);
            setPoint({ clientX: rect.left + 16, clientY: rect.top, height: rect.height });
        };
        const rowProps = (name: string) => ({
            role: "button",
            tabIndex: 0,
            className: "rounded-sm border border-border px-2 py-1",
            onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
                if (event.key !== "F10" || !event.shiftKey)
                    return;
                event.preventDefault();
                openAt(name, event.currentTarget);
            },
        });
        return (<div className="flex h-[calc(100vh-2rem)] flex-col justify-between">
        <div {...rowProps("Alpha")}>Alpha</div>
        <div {...rowProps("Bravo")}>Bravo</div>
        <DropdownMenu open={point !== undefined} onOpenChange={(isOpen) => !isOpen && setPoint(undefined)}>
          <DropdownMenuContent point={point} aria-label={`Actions for ${row ?? "row"}`}>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{row}</DropdownMenuLabel>
              <DropdownMenuItem>Open</DropdownMenuItem>
              <DropdownMenuItem>Rename</DropdownMenuItem>
              <DropdownMenuItem>Move</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>);
    }
}
```

### FilterableSubmenu

```tsx
{
    render: () => (<DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline"/>}>
        <MenuIcon data-icon="inline-start"/>
        Track actions
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <MenuFilterProvider>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Add to playlist</DropdownMenuSubTrigger>
              <DropdownMenuSubContent aria-label="Add to playlist">
                <MenuInput aria-label="Filter playlists" placeholder="Filter playlists"/>
                <MenuList>
                  {PLAYLISTS.map((playlist) => (<DropdownMenuItem key={playlist}>{playlist}</DropdownMenuItem>))}
                </MenuList>
                <MenuEmpty>No playlists match</MenuEmpty>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </MenuFilterProvider>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>)
}
```
