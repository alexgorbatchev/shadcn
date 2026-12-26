# Avatar

Story: @alexgorbatchev/shadcn/components/data-display/Avatar
Source: src/components/stories/data-display/Avatar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Avatar.stories.tsx)

## Public imports

```tsx
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps } from "react";
import { PlusIcon } from "lucide-react";
```

## React example

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Avatar>
      <AvatarImage src="data:image/png;base64,invalid" alt="Alex" />
      <AvatarFallback>AG</AvatarFallback>
    </Avatar>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  shape?: "circle" | "square";
  // `control` follows the density and stays clear of the border of the button it is in.
  size?: "default" | "control" | "sm" | "lg" | "preview" | "full";
}
```

## Default component

```tsx
Avatar
```

## Story controls

```tsx
{ size: { control: "select", options: ["default", "sm", "lg", "preview", "full"] } }
```

## Default render

```tsx
({ imageClassName, imageRef, fallbackClassName, fallbackRef, ...args }) => (<Avatar {...args}>
      <AvatarImage src={fixture_avatarImage} alt="Alex" className={imageClassName} ref={imageRef}/>
      <AvatarFallback className={fallbackClassName} ref={fallbackRef}>
        AG
      </AvatarFallback>
    </Avatar>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Image

```tsx
{}
```

### Small

```tsx
{
    args: { size: "sm" }
}
```

### Large

```tsx
{
    args: { size: "lg" }
}
```

### FullWidth

```tsx
{
    args: { size: "full", shape: "square" },
    decorators: [
        (Story) => (<div data-testid="Avatar--container" className="w-52">
        <Story />
      </div>),
    ]
}
```

### Square

```tsx
{
    args: { shape: "square" }
}
```

### Fallback

```tsx
{
    render: (args) => (<Avatar {...args}>
      <AvatarImage src="data:image/png;base64,invalid" alt="Alex"/>
      <AvatarFallback>AG</AvatarFallback>
    </Avatar>)
}
```

### Group

```tsx
{
    render: () => (<AvatarGroup aria-label="Project members">
      <Avatar>
        <AvatarFallback>AG</AvatarFallback>
        <AvatarBadge aria-label="Online"/>
      </Avatar>
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>)
}
```

### StateCallback

```tsx
{
    args: { className: fn(() => "") }
}
```

### ImageCallback

```tsx
{
    args: { imageClassName: fn(() => "p-1"), imageRef: fn() }
}
```

### FallbackCallback

```tsx
{
    args: { fallbackClassName: fn(() => "p-1"), fallbackRef: fn() },
    render: (args) => (<Avatar>
      <AvatarFallback className={args.fallbackClassName} ref={args.fallbackRef}>
        AG
      </AvatarFallback>
    </Avatar>)
}
```

### BadgeWithIcon

```tsx
{
    args: { size: "lg" },
    render: (args) => (<Avatar {...args}>
      <AvatarFallback>AG</AvatarFallback>
      <AvatarBadge aria-label="Available">
        <PlusIcon aria-hidden="true"/>
      </AvatarBadge>
    </Avatar>)
}
```

### SmallBadgeWithIcon

```tsx
{
    args: { size: "sm" },
    render: (args) => (<Avatar {...args}>
      <AvatarFallback>AG</AvatarFallback>
      <AvatarBadge aria-label="Available">
        <PlusIcon aria-hidden="true"/>
      </AvatarBadge>
    </Avatar>)
}
```

### GroupWithIcon

```tsx
{
    render: (args) => (<AvatarGroup aria-label="Project members">
      <Avatar {...args}>
        <AvatarFallback>AG</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount aria-label="Three more members">
        <PlusIcon aria-hidden="true"/>
      </AvatarGroupCount>
    </AvatarGroup>)
}
```

### SmallGroupWithIcon

```tsx
{
    render: (args) => (<AvatarGroup aria-label="Project members">
      <Avatar {...args}>
        <AvatarFallback>AG</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount aria-label="Three more members">
        <PlusIcon aria-hidden="true"/>
      </AvatarGroupCount>
    </AvatarGroup>),
    args: { size: "sm" }
}
```

### LargeGroupWithIcon

```tsx
{
    render: (args) => (<AvatarGroup aria-label="Project members">
      <Avatar {...args}>
        <AvatarFallback>AG</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount aria-label="Three more members">
        <PlusIcon aria-hidden="true"/>
      </AvatarGroupCount>
    </AvatarGroup>),
    args: { size: "lg" }
}
```

### RightToLeft

```tsx
{
    render: () => (<AvatarGroup dir="rtl" aria-label="Project members">
      <Avatar>
        <AvatarFallback>AG</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>)
}
```

### Dropdown

```tsx
{
    args: { onClick: fn() },
    render: (args) => (<DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" aria-label="Account menu"/>}>
        <Avatar size="control">
          <AvatarImage src={fixture_avatarImage} alt="Alex"/>
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={args.onClick}>Profile</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>)
}
```
