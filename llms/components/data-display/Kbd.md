# Kbd

Story: @alexgorbatchev/shadcn/components/data-display/Kbd
Source: src/components/stories/data-display/Kbd.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/data-display/Kbd.stories.tsx)

## Public imports

```tsx
import { Kbd, KbdGroup, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuTrigger, Tooltip, TooltipProvider, TooltipContent, TooltipTrigger, InputGroup, InputGroupAddon, InputGroupInput } from "@alexgorbatchev/shadcn";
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
      Accept <Kbd data-icon="inline-end">⏎</Kbd>
    </Button>)
}
```

### InDisabledButton

```tsx
{
    render: () => (<div className="flex flex-wrap gap-2">
      {(["default", "success", "warning", "outline"] as const).map((variant) => (<Button key={variant} variant={variant} disabled>
          Accept <Kbd>⏎</Kbd>
        </Button>))}
    </div>)
}
```

### InMenuItem

```tsx
{
    render: () => (<>
      <Kbd>R</Kbd>
      <Button>
        Primary <Kbd>P</Kbd>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline"/>}>Track actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            Edit
            <DropdownMenuShortcut>
              <Kbd>E</Kbd>
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>)
}
```

### InMenuItemDark

```tsx
{
    render: () => (<>
      <Kbd>R</Kbd>
      <Button>
        Primary <Kbd>P</Kbd>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline"/>}>Track actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            Edit
            <DropdownMenuShortcut>
              <Kbd>E</Kbd>
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>),
    globals: { theme: "dark" }
}
```

### InTooltip

```tsx
{
    render: () => (<TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline"/>} aria-label="Save changes">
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
