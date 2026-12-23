# ComposerBar

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerBar
Source: src/components/stories/assistant-ui/elements/composer/ComposerBar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerBar.stories.tsx)

## Public imports

```tsx
import { ComposerBar, ComposerInput } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ComposerBar
```

## Default args

```tsx
{ children: <ComposerInput aria-label="Message"/> }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Dragging

```tsx
{
    args: { dragActive: true }
}
```
