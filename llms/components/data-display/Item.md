# Item

Story: @alexgorbatchev/shadcn/components/data-display/Item
Source: src/components/stories/data-display/Item.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/Item.stories.tsx)

## Public imports

```tsx
import { Button, Avatar, AvatarFallback, AvatarGroup, AvatarImage, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemLink, ItemMedia, ItemSeparator, ItemTitle } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { Separator } from "@base-ui/react/separator";
import { useState, type MouseEvent } from "react";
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
```

## React example

```tsx
import { Item, ItemContent, ItemTitle, ItemMedia } from "@alexgorbatchev/shadcn";
import { FileIcon } from "lucide-react";

export function Example() {
  return (
    <Item>
      <ItemContent>
        <ItemTitle>
          <ItemMedia>
            <FileIcon data-testid="title-icon" aria-hidden="true" />
          </ItemMedia>
          <span>Document title</span>
        </ItemTitle>
      </ItemContent>
    </Item>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  size?: "default" | "xs" | "sm" | null;
  variant?: "default" | "outline" | "muted" | null;
}
```

## Default component

```tsx
Item
```

## Story controls

```tsx
{
    variant: { control: "select", options: ["default", "outline", "muted"] },
    size: { control: "select", options: ["default", "sm", "xs"] },
    density: { control: "select", options: ["compact", "comfortable"] },
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: function Render(args) {
        const [saved, setSaved] = useState(false);
        return (<ItemGroup aria-label="Documents">
        <Item {...args} role="listitem">
          <ItemHeader>Workspace</ItemHeader>
          <ItemMedia variant="icon">
            <FileIcon data-testid="default-item-icon" aria-hidden="true"/>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Project notes</ItemTitle>
            <ItemDescription>Shared notes for the team.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button onClick={() => setSaved(true)}>
              <CheckIcon aria-hidden="true" data-icon="inline-start"/>
              Save notes
            </Button>
          </ItemActions>
          <ItemFooter>
            <output aria-label="Save status">{saved ? "Saved" : "Unsaved"}</output>
          </ItemFooter>
        </Item>
        <ItemSeparator />
        <div role="listitem">
          <Item render={<a href="#archive"/>}>
            <ItemContent>
              <ItemTitle>Archive</ItemTitle>
              <ItemDescription>Browse earlier notes.</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </ItemGroup>);
    }
}
```

### Outline

```tsx
{
    render: function Render(args) {
        const [saved, setSaved] = useState(false);
        return (<ItemGroup aria-label="Documents">
        <Item {...args} role="listitem">
          <ItemHeader>Workspace</ItemHeader>
          <ItemMedia variant="icon">
            <FileIcon data-testid="default-item-icon" aria-hidden="true"/>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Project notes</ItemTitle>
            <ItemDescription>Shared notes for the team.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button onClick={() => setSaved(true)}>
              <CheckIcon aria-hidden="true" data-icon="inline-start"/>
              Save notes
            </Button>
          </ItemActions>
          <ItemFooter>
            <output aria-label="Save status">{saved ? "Saved" : "Unsaved"}</output>
          </ItemFooter>
        </Item>
        <ItemSeparator />
        <div role="listitem">
          <Item render={<a href="#archive"/>}>
            <ItemContent>
              <ItemTitle>Archive</ItemTitle>
              <ItemDescription>Browse earlier notes.</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </ItemGroup>);
    },
    args: { variant: "outline" }
}
```

### Muted

```tsx
{
    render: function Render(args) {
        const [saved, setSaved] = useState(false);
        return (<ItemGroup aria-label="Documents">
        <Item {...args} role="listitem">
          <ItemHeader>Workspace</ItemHeader>
          <ItemMedia variant="icon">
            <FileIcon data-testid="default-item-icon" aria-hidden="true"/>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Project notes</ItemTitle>
            <ItemDescription>Shared notes for the team.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button onClick={() => setSaved(true)}>
              <CheckIcon aria-hidden="true" data-icon="inline-start"/>
              Save notes
            </Button>
          </ItemActions>
          <ItemFooter>
            <output aria-label="Save status">{saved ? "Saved" : "Unsaved"}</output>
          </ItemFooter>
        </Item>
        <ItemSeparator />
        <div role="listitem">
          <Item render={<a href="#archive"/>}>
            <ItemContent>
              <ItemTitle>Archive</ItemTitle>
              <ItemDescription>Browse earlier notes.</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </ItemGroup>);
    },
    args: { variant: "muted", size: "sm" }
}
```

### Compact

```tsx
{
    render: function Render(args) {
        const [saved, setSaved] = useState(false);
        return (<ItemGroup aria-label="Documents">
        <Item {...args} role="listitem">
          <ItemHeader>Workspace</ItemHeader>
          <ItemMedia variant="icon">
            <FileIcon data-testid="default-item-icon" aria-hidden="true"/>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Project notes</ItemTitle>
            <ItemDescription>Shared notes for the team.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button onClick={() => setSaved(true)}>
              <CheckIcon aria-hidden="true" data-icon="inline-start"/>
              Save notes
            </Button>
          </ItemActions>
          <ItemFooter>
            <output aria-label="Save status">{saved ? "Saved" : "Unsaved"}</output>
          </ItemFooter>
        </Item>
        <ItemSeparator />
        <div role="listitem">
          <Item render={<a href="#archive"/>}>
            <ItemContent>
              <ItemTitle>Archive</ItemTitle>
              <ItemDescription>Browse earlier notes.</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </ItemGroup>);
    },
    args: { density: "compact", size: "xs" }
}
```

### TitleMedia

```tsx
{
    render: (args) => (<Item {...args}>
      <ItemContent>
        <ItemTitle>
          <ItemMedia>
            <FileIcon data-testid="title-icon" aria-hidden="true"/>
          </ItemMedia>
          <span>Document title</span>
        </ItemTitle>
      </ItemContent>
    </Item>)
}
```

### WrappedTitle

```tsx
{
    render: (args) => (<div data-testid="title-container" className="w-56">
      <Item {...args} render={<dl />}>
        <ItemContent>
          <dt>
            <ItemTitle wrap>
              <ItemMedia variant="icon">
                <FileIcon aria-hidden="true"/>
              </ItemMedia>
              A long saved title with repeated details and a verylongunbrokenmarkertitlethatmustremainreadable
            </ItemTitle>
          </dt>
          <dd className="ps-6 text-sm text-muted-foreground">Saved item details</dd>
        </ItemContent>
      </Item>
    </div>)
}
```

### WrappedDescription

```tsx
{
    render: (args) => (<div data-testid="phone-row" className="w-72">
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
    </div>)
}
```

### TruncatedTitle

```tsx
{
    render: (args) => {
        const longTitle = "Q1 · Should the homelab security audit accept the webhook endpoint as an approved ingress route?";
        return (<div className="flex flex-col gap-4">
        <div data-testid="narrow-item" className="w-80">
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
      </div>);
    }
}
```

### NativeSeparatorCallback

```tsx
{
    render: () => {
        const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
        return (<ItemGroup aria-label="Orientation-aware documents" className={orientation === "horizontal" ? "flex-col" : "flex-row"}>
        <Item role="listitem">
          <ItemContent>
            <ItemTitle>Project notes</ItemTitle>
            <ItemDescription>Adjust the document separator.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button onClick={() => setOrientation(orientation === "horizontal" ? "vertical" : "horizontal")}>
              <RotateCwIcon aria-hidden="true" data-icon="inline-start"/>
              Change separator orientation
            </Button>
          </ItemActions>
        </Item>
        <ItemSeparator orientation={orientation} className={separatorClassName}/>
        <Item role="listitem">
          <ItemContent>
            <ItemTitle>Archive</ItemTitle>
            <ItemDescription>Earlier project notes.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>);
    }
}
```

### RightToLeft

```tsx
{
    render: function Render(args) {
        const [saved, setSaved] = useState(false);
        return (<ItemGroup aria-label="Documents">
        <Item {...args} role="listitem">
          <ItemHeader>Workspace</ItemHeader>
          <ItemMedia variant="icon">
            <FileIcon data-testid="default-item-icon" aria-hidden="true"/>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Project notes</ItemTitle>
            <ItemDescription>Shared notes for the team.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button onClick={() => setSaved(true)}>
              <CheckIcon aria-hidden="true" data-icon="inline-start"/>
              Save notes
            </Button>
          </ItemActions>
          <ItemFooter>
            <output aria-label="Save status">{saved ? "Saved" : "Unsaved"}</output>
          </ItemFooter>
        </Item>
        <ItemSeparator />
        <div role="listitem">
          <Item render={<a href="#archive"/>}>
            <ItemContent>
              <ItemTitle>Archive</ItemTitle>
              <ItemDescription>Browse earlier notes.</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </ItemGroup>);
    },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### WithAvatar

```tsx
{
    render: (args) => (<Item {...args} variant="outline">
      <ItemMedia>
        <Avatar>
          <AvatarImage src={fixture_avatarImage} alt="Alex"/>
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Alex</ItemTitle>
        <ItemDescription>Project owner</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" onClick={onOpenProfile}>
          <ExternalLinkIcon aria-hidden="true" data-icon="inline-start"/>
          Open profile
        </Button>
      </ItemActions>
    </Item>)
}
```

### WithAvatarGroup

```tsx
{
    render: function Render(args) {
        const [invited, setInvited] = useState(false);
        return (<Item {...args} variant="outline" className="max-w-lg">
        <ItemMedia>
          <AvatarGroup aria-label="Team members">
            {["Alex", "Jordan", "Sam"].map((name) => (<Avatar key={name}>
                <AvatarImage src={fixture_avatarImage} alt={name}/>
                <AvatarFallback>{name.slice(0, 1)}</AvatarFallback>
              </Avatar>))}
          </AvatarGroup>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Project team</ItemTitle>
          <ItemDescription>Invite your team to collaborate.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" onClick={() => setInvited(true)}>
            <UserPlusIcon aria-hidden="true" data-icon="inline-start"/>
            Invite team
          </Button>
        </ItemActions>
        <ItemFooter>
          <output aria-label="Invitation status">{invited ? "Invited" : "Pending"}</output>
        </ItemFooter>
      </Item>);
    }
}
```

### RightToLeftAvatarGroup

```tsx
{
    render: function Render(args) {
        const [invited, setInvited] = useState(false);
        return (<Item {...args} variant="outline" className="max-w-lg">
        <ItemMedia>
          <AvatarGroup aria-label="Team members">
            {["Alex", "Jordan", "Sam"].map((name) => (<Avatar key={name}>
                <AvatarImage src={fixture_avatarImage} alt={name}/>
                <AvatarFallback>{name.slice(0, 1)}</AvatarFallback>
              </Avatar>))}
          </AvatarGroup>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Project team</ItemTitle>
          <ItemDescription>Invite your team to collaborate.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" onClick={() => setInvited(true)}>
            <UserPlusIcon aria-hidden="true" data-icon="inline-start"/>
            Invite team
          </Button>
        </ItemActions>
        <ItemFooter>
          <output aria-label="Invitation status">{invited ? "Invited" : "Pending"}</output>
        </ItemFooter>
      </Item>);
    },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### WithImage

```tsx
{
    render: (args) => (<Item {...args} variant="outline">
      <ItemMedia variant="image">
        <img src={fixture_avatarImage} alt="Project preview"/>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Project preview</ItemTitle>
        <ItemDescription>Latest project snapshot.</ItemDescription>
      </ItemContent>
    </Item>)
}
```

### SmallImage

```tsx
{
    render: (args) => (<Item {...args} variant="outline">
      <ItemMedia variant="image">
        <img src={fixture_avatarImage} alt="Project preview"/>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Project preview</ItemTitle>
        <ItemDescription>Latest project snapshot.</ItemDescription>
      </ItemContent>
    </Item>),
    args: { size: "sm" }
}
```

### ExtraSmallImage

```tsx
{
    render: (args) => (<Item {...args} variant="outline">
      <ItemMedia variant="image">
        <img src={fixture_avatarImage} alt="Project preview"/>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Project preview</ItemTitle>
        <ItemDescription>Latest project snapshot.</ItemDescription>
      </ItemContent>
    </Item>),
    args: { size: "xs" }
}
```

### Header

```tsx
{
    render: () => (<ItemGroup aria-label="Project stages" className="grid grid-cols-3">
      <Item variant="outline" role="listitem">
        <ItemHeader>
          <img src={fixture_avatarImage} alt="Build preview" className="aspect-square w-full object-cover"/>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Build</ItemTitle>
          <ItemDescription>Create the project.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" role="listitem">
        <ItemHeader>
          <img src={fixture_avatarImage} alt="Ship preview" className="aspect-square w-full object-cover"/>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Ship</ItemTitle>
          <ItemDescription>Release the project.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" role="listitem">
        <ItemHeader>
          <img src={fixture_avatarImage} alt="Observe preview" className="aspect-square w-full object-cover"/>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Observe</ItemTitle>
          <ItemDescription>Monitor the project.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>)
}
```

### NativeLink

```tsx
{
    args: { ref: fn(), onClick: fn((event: MouseEvent<HTMLDivElement>) => event.preventDefault()) },
    render: (args) => (<Item {...args} render={<a href="#project-notes" ref={renderedLinkRef} onClick={renderedLinkClick}/>} variant="outline">
      <ItemContent>
        <ItemTitle>Project notes</ItemTitle>
        <ItemDescription>Browse shared notes.</ItemDescription>
      </ItemContent>
    </Item>)
}
```

### StretchedLink

```tsx
{
    render: (args) => (<Item {...args} variant="outline">
      <ItemMedia variant="icon">
        <FileIcon aria-hidden="true"/>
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
          <PlayIcon aria-hidden="true" data-icon="inline-start"/>
          Play sample
        </Button>
      </ItemActions>
    </Item>)
}
```

### InteractiveCurrent

```tsx
{
    render: function Render() {
        const [current, setCurrent] = useState("first");
        return (<ItemGroup aria-label="Queue decisions">
        {(["first", "second"] as const).map((id) => (<div key={id} role="listitem">
            <Item size="xs" variant="outline" aria-current={current === id ? "true" : undefined} render={<button type="button" onClick={() => setCurrent(id)}/>}>
              <ItemContent>
                <ItemTitle>{id === "first" ? "First decision" : "Second decision"}</ItemTitle>
              </ItemContent>
            </Item>
          </div>))}
      </ItemGroup>);
    }
}
```

### InteractiveWrappedTitle

```tsx
{
    render: () => (<div style={{ width: 280 }}>
      <Item size="xs" variant="outline" render={<button type="button"/>}>
        <ItemContent>
          <ItemTitle wrap>Supply-chain vendor quotes and proofs of delivery for the hardware refresh</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ItemDescription>waiting 2 h</ItemDescription>
        </ItemActions>
      </Item>
    </div>)
}
```

### InDropdown

```tsx
{
    render: function Render() {
        const [owner, setOwner] = useState("");
        return (<div>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"/>}>
            <UserIcon aria-hidden="true" data-icon="inline-start"/>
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
        <output aria-label="Selected owner">{owner}</output>
      </div>);
    }
}
```
