# TaskGroup

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/agents-tasks/TaskGroup
Source: src/components/stories/assistant-ui/native/agents-tasks/TaskGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/agents-tasks/TaskGroup.stories.tsx)

## Public imports

```tsx
import { TaskGroup } from "@alexgorbatchev/shadcn/assistant-ui/native/task-group";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  group: MessagePrimitive.GroupedParts.GroupPart<`group-${string}`>;
  className?: string;
}
```

## Default component

```tsx
TaskGroup
```

## Default render

```tsx
() => <NativeTaskFixture group fitContent/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Paginated

```tsx
{}
```

### CompactDark

```tsx
{
    globals: { theme: "dark", density: "compact" }
}
```

### ComfortableLight

```tsx
{
    globals: { theme: "light", density: "comfortable" }
}
```

### Running

```tsx
{
    render: () => <NativeTaskFixture group fitContent state="running" count={2}/>
}
```

### Waiting

```tsx
{
    render: () => <NativeTaskFixture group fitContent state="waiting" count={2}/>
}
```

### Failed

```tsx
{
    render: () => <NativeTaskFixture group fitContent state="failed" count={2}/>
}
```

### SingleTask

```tsx
{
    render: () => <NativeTaskFixture group fitContent count={1}/>
}
```
