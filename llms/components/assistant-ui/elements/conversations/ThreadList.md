# ThreadList

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ThreadList
Source: src/components/stories/assistant-ui/elements/conversations/ThreadList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/conversations/ThreadList.stories.tsx)

## Public imports

```tsx
import { ThreadList } from "@alexgorbatchev/shadcn/assistant-ui/thread-list";
```

## React example

```tsx
import { ThreadList } from "@alexgorbatchev/shadcn/assistant-ui/thread-list";

export function Example() {
  return (
    <ThreadList
      threads={[
        { id: "one", title: "Workspace review", time: "Today" },
        { id: "two", title: "API design", time: "Yesterday", unread: true },
      ]}
      activeIndex={0}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeIndex: number;
  threads: readonly IThreadItem[];
  onActiveIndexChange?: ((index: number) => void);
  onDelete?: ((index: number) => void);
  onRename?: ((index: number) => void);
}
```

## Default component

```tsx
ThreadList
```

## Default render

```tsx
(args) => <ThreadList {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        threads: [
            { id: "one", title: "Workspace review", time: "Today" },
            { id: "two", title: "API design", time: "Yesterday", unread: true },
        ],
        activeIndex: 0,
        onActiveIndexChange: fn(),
        onRename: fn(),
        onDelete: fn(),
    }
}
```

### LongTitle

```tsx
{
    args: {
        ...Default.args,
        threads: [{ id: "long", title: "Investigate the intermittent deployment failure", time: "Today" }],
    }
}
```

### LightTheme

```tsx
{
    args: {
        threads: [
            { id: "one", title: "Workspace review", time: "Today" },
            { id: "two", title: "API design", time: "Yesterday", unread: true },
        ],
        activeIndex: 0,
        onActiveIndexChange: fn(),
        onRename: fn(),
        onDelete: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        threads: [
            { id: "one", title: "Workspace review", time: "Today" },
            { id: "two", title: "API design", time: "Yesterday", unread: true },
        ],
        activeIndex: 0,
        onActiveIndexChange: fn(),
        onRename: fn(),
        onDelete: fn(),
    },
    globals: { theme: "dark" }
}
```

### ReadOnly

```tsx
{
    args: { threads: Default.args?.threads, activeIndex: 0 }
}
```

### RenameOnly

```tsx
{
    args: { ...ReadOnly.args, onRename: fn() }
}
```

### DeleteOnly

```tsx
{
    args: { ...ReadOnly.args, onDelete: fn() }
}
```

### ActionsWithoutSelection

```tsx
{
    args: { ...RenameOnly.args, onDelete: fn() }
}
```

### SelectWithRename

```tsx
{
    args: { ...RenameOnly.args, onActiveIndexChange: fn() }
}
```

### NarrowColumn

```tsx
{
    args: { threads: Default.args?.threads, activeIndex: 0, onRename: fn(), onDelete: fn() },
    decorators: [
        (Story) => (<div className="w-[280px]">
        <Story />
      </div>),
    ]
}
```

### PhoneWidth

```tsx
{
    args: { ...LongTitle.args, onActiveIndexChange: undefined },
    globals: { density: "touch" },
    decorators: [
        (Story) => (<div className="w-[342px]">
        <Story />
      </div>),
    ]
}
```

### NarrowSelectable

```tsx
{
    args: { ...LongTitle.args },
    decorators: [
        (Story) => (<div className="w-[280px]">
        <Story />
      </div>),
    ]
}
```
