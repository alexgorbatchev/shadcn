# ComposerMenuItem

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerMenuItem
Source: src/components/stories/assistant-ui/elements/composer/ComposerMenuItem.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/composer/ComposerMenuItem.stories.tsx)

## Public imports

```tsx
import { ComposerMenuItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-menu-item";
```

## React example

```tsx
import { ComposerMenuItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-menu-item";

export function Example() {
  return <ComposerMenuItem active={false}>Review the change</ComposerMenuItem>;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  active?: boolean;
  shortcut?: string;
}
```

## Default component

```tsx
ComposerMenuItem
```

## Default args

```tsx
{ children: "Review the change", active: false, onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Available

```tsx
{}
```

### Active

```tsx
{
    args: { active: true, shortcut: "Enter" }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
