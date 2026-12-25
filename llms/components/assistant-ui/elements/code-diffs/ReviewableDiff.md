# ReviewableDiff

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/ReviewableDiff
Source: src/components/stories/assistant-ui/elements/code-diffs/ReviewableDiff.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/code-diffs/ReviewableDiff.stories.tsx)

## Public imports

```tsx
import { ReviewableDiff } from "@alexgorbatchev/shadcn/assistant-ui/reviewable-diff";
```

## React example

```tsx
import { ReviewableDiff } from "@alexgorbatchev/shadcn/assistant-ui/reviewable-diff";

export function Example() {
  return (
    <ReviewableDiff
      filename="src/workspace.ts"
      hunks={[
        {
          id: "one",
          range: "1–2",
          decision: "pending",
          lines: [
            { kind: "removed", text: "const ready = false;" },
            { kind: "added", text: "const ready = true;" },
          ],
        },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  filename: string;
  hunks: readonly IDiffHunk[];
  onApply?: (() => void);
  onDiscard?: ((id: string) => void);
  onKeep?: ((id: string) => void);
}
```

## Default component

```tsx
ReviewableDiff
```

## Default render

```tsx
(args) => <ReviewableDiff {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        filename: "src/workspace.ts",
        hunks: [
            {
                id: "one",
                range: "1–2",
                decision: "pending",
                lines: [
                    { kind: "removed", text: "const ready = false;" },
                    { kind: "added", text: "const ready = true;" },
                ],
            },
        ],
        onKeep: fn(),
        onDiscard: fn(),
        onApply: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        filename: "src/workspace.ts",
        hunks: [
            {
                id: "one",
                range: "1–2",
                decision: "pending",
                lines: [
                    { kind: "removed", text: "const ready = false;" },
                    { kind: "added", text: "const ready = true;" },
                ],
            },
        ],
        onKeep: fn(),
        onDiscard: fn(),
        onApply: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        filename: "src/workspace.ts",
        hunks: [
            {
                id: "one",
                range: "1–2",
                decision: "pending",
                lines: [
                    { kind: "removed", text: "const ready = false;" },
                    { kind: "added", text: "const ready = true;" },
                ],
            },
        ],
        onKeep: fn(),
        onDiscard: fn(),
        onApply: fn(),
    },
    globals: { theme: "dark" }
}
```
