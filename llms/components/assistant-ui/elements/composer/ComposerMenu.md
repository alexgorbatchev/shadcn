# ComposerMenu

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerMenu
Source: src/components/stories/assistant-ui/elements/composer/ComposerMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerMenu.stories.tsx)

## Public imports

```tsx
import { Composer, ComposerInput, ComposerMenu, ComposerMenuItem } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ComposerMenu
```

## Default args

```tsx
{ open: true, children: <ComposerMenuItem>Review change</ComposerMenuItem>, onClick: fn() }
```

## Default render

```tsx
(args) => (<Composer>
      <ComposerMenu {...args}/>
      <ComposerInput aria-label="Message"/>
    </Composer>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Open

```tsx
{}
```

### Closed

```tsx
{
    args: { open: false }
}
```

### EndAligned

```tsx
{
    args: { align: "end" }
}
```
