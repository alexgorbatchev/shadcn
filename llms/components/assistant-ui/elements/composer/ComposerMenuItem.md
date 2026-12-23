# ComposerMenuItem

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerMenuItem
Source: src/components/stories/assistant-ui/elements/composer/ComposerMenuItem.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerMenuItem.stories.tsx)

## Public imports

```tsx
import { ComposerMenuItem } from "@alexgorbatchev/shadcn/assistant-ui";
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
