# HarnessIcon

Story: @alexgorbatchev/shadcn/components/data-display/HarnessIcon
Source: src/components/stories/data-display/HarnessIcon.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/HarnessIcon.stories.tsx)

## Public imports

```tsx
import { HarnessIcon, Stack } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { Stack, HarnessIcon } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Stack direction="horizontal" gap="control">
      <HarnessIcon kind="codex" />
      <HarnessIcon kind="claude" />
      <HarnessIcon kind="antigravity" />
    </Stack>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  kind: HarnessKind;
}
```

## Default component

```tsx
HarnessIcon
```

## Default args

```tsx
{ kind: "codex" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### AllHarnesses

```tsx
{
    render: () => (<Stack direction="horizontal" gap="control">
      <HarnessIcon kind="codex"/>
      <HarnessIcon kind="claude"/>
      <HarnessIcon kind="antigravity"/>
    </Stack>)
}
```
