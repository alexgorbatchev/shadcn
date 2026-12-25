# ComposerCommandItem

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerCommandItem
Source: src/components/stories/assistant-ui/elements/composer/ComposerCommandItem.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/composer/ComposerCommandItem.stories.tsx)

## Public imports

```tsx
import { ComposerCommandItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-command-item";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  active: boolean;
  command: IComposerCommand;
}
```

## Default component

```tsx
ComposerCommandItem
```

## Default args

```tsx
{ command: fixture_composerCommand, active: false, onClick: fn() }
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
    args: { active: true }
}
```
