# Separator

Story: @alexgorbatchev/shadcn/components/layout/Separator
Source: src/components/stories/layout/Separator.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/layout/Separator.stories.tsx)

## Public imports

```tsx
import { Separator } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { Separator } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <span>Project</span>
      <Separator />
      <span>Settings</span>
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  thickness?: "default" | "strong";
}
```

## Default component

```tsx
Separator
```

## Default render

```tsx
(args) => (<div className="flex flex-col gap-4">
      <span>Project</span>
      <Separator {...args}/>
      <span>Settings</span>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Horizontal

```tsx
{}
```

### Vertical

```tsx
{
    render: () => (<div className="flex h-10 items-center gap-4">
      <span>Overview</span>
      <Separator orientation="vertical"/>
      <span>Settings</span>
    </div>)
}
```

### NativeCallback

```tsx
{
    args: { orientation: "vertical", className: (state) => (state.orientation === "vertical" ? "h-12" : "h-8") }
}
```

### Navigation

```tsx
{
    render: () => (<nav aria-label="Project navigation" className="flex h-10 items-center gap-4">
      <a href="#overview" onClick={(event) => event.preventDefault()}>
        Overview
      </a>
      <Separator orientation="vertical"/>
      <a href="#settings" onClick={(event) => event.preventDefault()}>
        Settings
      </a>
    </nav>)
}
```

### List

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      <dl>
        <dt>Project</dt>
        <dd>Design system</dd>
      </dl>
      <Separator />
      <dl>
        <dt>Status</dt>
        <dd>Active</dd>
      </dl>
    </div>)
}
```

### RightToLeft

```tsx
{
    render: () => (<div dir="rtl" className="flex h-10 items-center gap-4">
      <span>Overview</span>
      <Separator orientation="vertical"/>
      <span>Settings</span>
    </div>)
}
```
