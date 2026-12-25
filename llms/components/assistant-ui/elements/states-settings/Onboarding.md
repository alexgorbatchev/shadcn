# Onboarding

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/Onboarding
Source: src/components/stories/assistant-ui/elements/states-settings/Onboarding.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/states-settings/Onboarding.stories.tsx)

## Public imports

```tsx
import { Onboarding } from "@alexgorbatchev/shadcn/assistant-ui/onboarding";
```

## React example

```tsx
import { Onboarding } from "@alexgorbatchev/shadcn/assistant-ui/onboarding";

export function Example() {
  return (
    <Onboarding
      steps={[
        {
          title: "Connect a workspace",
          body: "Choose a folder to begin.",
          example: "devhost run",
        },
      ]}
      index={0}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  index: number;
  steps: readonly IOnboardingStep[];
  onNext?: (() => void);
  onSkip?: (() => void);
}
```

## Default component

```tsx
Onboarding
```

## Default render

```tsx
(args) => <Onboarding {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        steps: [{ title: "Connect a workspace", body: "Choose a folder to begin.", example: "devhost run" }],
        index: 0,
        onNext: fn(),
        onSkip: fn(),
    }
}
```

### FirstStep

```tsx
{
    args: {
        ...Default.args,
        steps: [
            { title: "Connect a workspace", body: "Choose a folder to begin.", example: "devhost run" },
            { title: "Review results", body: "Inspect the output.", example: "devhost status" },
        ],
        index: 0,
    }
}
```

### LightTheme

```tsx
{
    args: {
        steps: [{ title: "Connect a workspace", body: "Choose a folder to begin.", example: "devhost run" }],
        index: 0,
        onNext: fn(),
        onSkip: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        steps: [{ title: "Connect a workspace", body: "Choose a folder to begin.", example: "devhost run" }],
        index: 0,
        onNext: fn(),
        onSkip: fn(),
    },
    globals: { theme: "dark" }
}
```
