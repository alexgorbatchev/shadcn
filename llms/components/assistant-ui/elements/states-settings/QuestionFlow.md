# QuestionFlow

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/QuestionFlow
Source: src/components/stories/assistant-ui/elements/states-settings/QuestionFlow.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/QuestionFlow.stories.tsx)

## Public imports

```tsx
import { QuestionFlow } from "@alexgorbatchev/shadcn/assistant-ui/question-flow";
```

## React example

```tsx
import { QuestionFlow } from "@alexgorbatchev/shadcn/assistant-ui/question-flow";

export function Example() {
  return (
    <QuestionFlow
      steps={[
        {
          id: "harness",
          question: "Choose a harness",
          options: [
            { id: "codex", label: "Codex" },
            { id: "claude", label: "Claude" },
          ],
        },
        {
          id: "context",
          question: "Choose context",
          selectionMode: "multiple",
          options: [
            { id: "page", label: "Page" },
            { id: "selection", label: "Selection" },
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
  steps: readonly IQuestionFlowStep[];
  choice?: Readonly<Record<string, readonly string[]>>;
  completeLabel?: string;
  defaultValue?: Readonly<Record<string, readonly string[]>>;
  onComplete?: ((answers: Record<string, string[]>) => void | Promise<void>);
}
```

## Default component

```tsx
QuestionFlow
```

## Default args

```tsx
{
    steps: [
        {
            id: "harness",
            question: "Choose a harness",
            options: [
                { id: "codex", label: "Codex" },
                { id: "claude", label: "Claude" },
            ],
        },
        {
            id: "context",
            question: "Choose context",
            selectionMode: "multiple",
            options: [
                { id: "page", label: "Page" },
                { id: "selection", label: "Selection" },
            ],
        },
    ],
    onComplete: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Complete

```tsx
{}
```

### Back

```tsx
{}
```

### FailedSubmission

```tsx
{
    args: { onComplete: fn(() => Promise.reject(new Error("Session unavailable"))) }
}
```

### ReadOnly

```tsx
{
    args: { onComplete: undefined, defaultValue: { harness: ["codex"], context: ["page"] } }
}
```

### Receipt

```tsx
{
    args: { choice: { harness: ["claude"], context: ["page", "selection"] } }
}
```
