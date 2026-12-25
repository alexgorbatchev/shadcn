# Toggle

Story: @alexgorbatchev/shadcn/components/actions/Toggle
Source: src/components/stories/actions/Toggle.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/actions/Toggle.stories.tsx)

## Public imports

```tsx
import { Toggle } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { BookmarkIcon } from "lucide-react";
```

## React example

```tsx
import { Toggle } from "@alexgorbatchev/shadcn";

export function Example() {
  return <Toggle aria-label="Bold">Bold</Toggle>;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | null;
  variant?: "default" | "outline" | null;
}
```

## Default component

```tsx
Toggle
```

## Story controls

```tsx
{
    variant: { control: "select", options: ["default", "outline"] },
    size: { control: "select", options: ["default", "sm", "lg", "icon", "icon-sm"] },
    density: { control: "select", options: ["compact", "comfortable"] },
}
```

## Default args

```tsx
{ children: "Bold", "aria-label": "Bold", onPressedChange: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Outline

```tsx
{
    args: { variant: "outline" }
}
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

### Icon

```tsx
{
    args: { size: "icon", "aria-label": "Bookmark", children: <BookmarkIcon aria-hidden="true"/> }
}
```

### SmallIcon

```tsx
{
    args: { ...Icon.args, size: "icon-sm" }
}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### Pressed

```tsx
{
    args: { defaultPressed: true }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### StateCallback

```tsx
{
    args: { className: fn(() => "font-normal") }
}
```

### IconOnly

```tsx
{
    args: { children: <BookmarkIcon aria-hidden="true"/>, "aria-label": "Bookmark" }
}
```

### RightToLeft

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Toggle {...args} dir="ltr" aria-label="Bookmark LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Bookmark</span>
      </Toggle>
      <Toggle {...args} dir="rtl" aria-label="Bookmark RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Bookmark</span>
      </Toggle>
      <Toggle {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Bookmark</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Toggle>
      <Toggle {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Bookmark</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Toggle>
    </div>)
}
```

### SmallRightToLeft

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Toggle {...args} dir="ltr" aria-label="Bookmark LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Bookmark</span>
      </Toggle>
      <Toggle {...args} dir="rtl" aria-label="Bookmark RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Bookmark</span>
      </Toggle>
      <Toggle {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Bookmark</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Toggle>
      <Toggle {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Bookmark</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Toggle>
    </div>),
    args: { size: "sm" }
}
```

### LargeRightToLeft

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Toggle {...args} dir="ltr" aria-label="Bookmark LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Bookmark</span>
      </Toggle>
      <Toggle {...args} dir="rtl" aria-label="Bookmark RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Bookmark</span>
      </Toggle>
      <Toggle {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Bookmark</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Toggle>
      <Toggle {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Bookmark</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Toggle>
    </div>),
    args: { size: "lg" }
}
```
