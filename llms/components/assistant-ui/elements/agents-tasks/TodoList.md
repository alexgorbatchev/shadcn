# TodoList

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/TodoList
Source: src/components/stories/assistant-ui/elements/agents-tasks/TodoList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/agents-tasks/TodoList.stories.tsx)

## Public imports

```tsx
import { TodoList } from "@alexgorbatchev/shadcn/assistant-ui/todo-list";
```

## React example

```tsx
import { TodoList } from "@alexgorbatchev/shadcn/assistant-ui/todo-list";

export function Example() {
  return (
    <TodoList
      items={[
        { id: "one", text: "Read the source", status: "done" },
        { id: "two", text: "Review the result", status: "pending" },
      ]}
      maxVisible={1}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  items: readonly ITodoItem[];
  description?: string;
  maxVisible?: number;
  revision?: number;
  title?: string;
}
```

## Default component

```tsx
TodoList
```

## Default render

```tsx
(args) => <TodoList {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        items: [
            { id: "one", text: "Read the source", status: "done" },
            { id: "two", text: "Review the result", status: "pending" },
        ],
        maxVisible: 1,
    }
}
```

### LightTheme

```tsx
{
    args: {
        items: [
            { id: "one", text: "Read the source", status: "done" },
            { id: "two", text: "Review the result", status: "pending" },
        ],
        maxVisible: 1,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        items: [
            { id: "one", text: "Read the source", status: "done" },
            { id: "two", text: "Review the result", status: "pending" },
        ],
        maxVisible: 1,
    },
    globals: { theme: "dark" }
}
```

### ActiveAndFailedRemainVisible

```tsx
{
    args: {
        title: "Release tasks",
        description: "Review the outstanding work",
        revision: 2,
        maxVisible: 0,
        items: [
            { id: "active", text: "Build", status: "active", description: "Compile the package" },
            { id: "failed", text: "Publish", status: "failed", reason: "Authentication unavailable" },
            { id: "failed-without-reason", text: "Retry", status: "failed" },
            { id: "cancelled", text: "Old release", status: "cancelled", description: "Obsolete details" },
        ],
    }
}
```

### AllVisible

```tsx
{
    args: { items: [{ id: "pending", text: "Review", status: "pending", description: "Read the results" }] }
}
```
