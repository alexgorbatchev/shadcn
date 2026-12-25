# PromptLibrary

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/PromptLibrary
Source: src/components/stories/assistant-ui/elements/composer/PromptLibrary.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/composer/PromptLibrary.stories.tsx)

## Public imports

```tsx
import { PromptLibrary } from "@alexgorbatchev/shadcn/assistant-ui/prompt-library";
```

## React example

```tsx
import { PromptLibrary } from "@alexgorbatchev/shadcn/assistant-ui/prompt-library";

export function Example() {
  return (
    <PromptLibrary
      prompts={[
        {
          id: "review",
          name: "Source review",
          body: "Review {{file}} for correctness",
          variables: ["file"],
        },
      ]}
      query=""
      selectedId="review"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  prompts: readonly ISavedPrompt[];
  query: string;
  selectedId: string;
  onInsert?: ((id: string) => void);
  onQueryChange?: ((query: string) => void);
  onSelect?: ((id: string) => void);
}
```

## Default component

```tsx
PromptLibrary
```

## Default render

```tsx
(args) => <PromptLibrary {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        prompts: [{ id: "review", name: "Source review", body: "Review {{file}} for correctness", variables: ["file"] }],
        query: "",
        selectedId: "review",
        onQueryChange: fn(),
        onSelect: fn(),
        onInsert: fn(),
    }
}
```

### Touch

```tsx
{
    args: {
        prompts: [{ id: "review", name: "Source review", body: "Review {{file}} for correctness", variables: ["file"] }],
        query: "",
        selectedId: "review",
        onQueryChange: fn(),
        onSelect: fn(),
        onInsert: fn(),
    },
    globals: { density: "touch" }
}
```

### LightTheme

```tsx
{
    args: {
        prompts: [{ id: "review", name: "Source review", body: "Review {{file}} for correctness", variables: ["file"] }],
        query: "",
        selectedId: "review",
        onQueryChange: fn(),
        onSelect: fn(),
        onInsert: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        prompts: [{ id: "review", name: "Source review", body: "Review {{file}} for correctness", variables: ["file"] }],
        query: "",
        selectedId: "review",
        onQueryChange: fn(),
        onSelect: fn(),
        onInsert: fn(),
    },
    globals: { theme: "dark" }
}
```

### KeyboardSearchAndInsert

```tsx
{
    render: () => <PromptLibraryFixture />
}
```

### InsertWithoutSelection

```tsx
{
    args: { ...Default.args, onSelect: undefined, onQueryChange: undefined }
}
```

### ReadOnly

```tsx
{
    args: { ...Default.args, onSelect: undefined, onInsert: undefined, onQueryChange: undefined }
}
```
