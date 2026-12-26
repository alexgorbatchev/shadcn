# Kbd

Story: @alexgorbatchev/shadcn/components/data-display/Kbd
Source: src/components/stories/data-display/Kbd.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Kbd.stories.tsx)

## Public imports

```tsx
import { Kbd, KbdGroup, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuTrigger, Tooltip, TooltipProvider, TooltipContent, TooltipTrigger, InputGroup, InputGroupAddon, InputGroupInput } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CheckIcon, CornerDownLeftIcon, ListMusicIcon, PencilIcon, PlayIcon, SaveIcon } from "lucide-react";
```

## React example

```tsx
import { Kbd } from "@alexgorbatchev/shadcn";

export function Example() {
  return <Kbd>Esc</Kbd>;
}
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
Kbd
```

## Default args

```tsx
{ children: "Esc" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Single

```tsx
{}
```

### Shortcut

```tsx
{
    render: () => (<KbdGroup aria-label="Command K">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>)
}
```

### InButton

```tsx
{
    render: () => (<Button variant="outline" onClick={onAccept}>
      <CheckIcon data-icon="inline-start"/>
      Accept
      <Kbd data-icon="inline-end" className="text-foreground">
        <EnterHint />
      </Kbd>
    </Button>)
}
```

### InDisabledButton

```tsx
{
    render: () => (<div className="flex flex-wrap gap-2">
      {(["default", "success", "warning", "outline"] as const).map((variant) => (<Button key={variant} variant={variant} disabled>
          <CheckIcon data-icon="inline-start"/>
          Accept{" "}
          <Kbd>
            <EnterHint />
          </Kbd>
        </Button>))}
    </div>)
}
```

### InMenuItem

```tsx
{
    render: () => (<div className="flex flex-wrap items-center gap-2">
      <Kbd>R</Kbd>
      <Button>
        <PlayIcon data-icon="inline-start"/>
        Primary <Kbd>P</Kbd>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline"/>}>
          <ListMusicIcon data-icon="inline-start"/>
          Track actions
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            <PencilIcon aria-hidden="true" data-icon="inline-start"/>
            Edit
            <DropdownMenuShortcut>
              <Kbd>E</Kbd>
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>)
}
```

### InMenuItemDark

```tsx
{
    render: () => (<div className="flex flex-wrap items-center gap-2">
      <Kbd>R</Kbd>
      <Button>
        <PlayIcon data-icon="inline-start"/>
        Primary <Kbd>P</Kbd>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline"/>}>
          <ListMusicIcon data-icon="inline-start"/>
          Track actions
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            <PencilIcon aria-hidden="true" data-icon="inline-start"/>
            Edit
            <DropdownMenuShortcut>
              <Kbd>E</Kbd>
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>),
    globals: { theme: "dark" }
}
```

### InTooltip

```tsx
{
    render: () => (<TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline"/>} aria-label="Save changes">
          <SaveIcon data-icon="inline-start"/>
          Save
        </TooltipTrigger>
        <TooltipContent>
          Save changes <Kbd>S</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>)
}
```

### InInputGroup

```tsx
{
    render: () => (<InputGroup>
      <InputGroupInput aria-label="Search"/>
      <InputGroupAddon align="inline-end" aria-label="Search shortcut">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>)
}
```

### RightToLeft

```tsx
{
    render: () => (<KbdGroup dir="rtl" aria-label="Command K">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>)
}
```
