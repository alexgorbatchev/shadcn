# GeminiLogo

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/branding/GeminiLogo
Source: src/components/stories/assistant-ui/elements/branding/GeminiLogo.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/branding/GeminiLogo.stories.tsx)

## Public imports

```tsx
import { GeminiLogo } from "@alexgorbatchev/shadcn/assistant-ui/gemini-logo";
```

## React example

```tsx
import { GeminiLogo } from "@alexgorbatchev/shadcn/assistant-ui/gemini-logo";

export function Example() {
  return <GeminiLogo />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  size?: "sm" | "text" | "md";
}
```

## Default component

```tsx
GeminiLogo
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Small

```tsx
{
    args: { size: "sm" }
}
```

### IndependentInstances

```tsx
{
    render: () => (<>
      <GeminiLogo />
      <GeminiLogo />
    </>)
}
```
