# ComposerTriggerPopover

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/composer/ComposerTriggerPopover
Source: src/components/stories/assistant-ui/native/composer/ComposerTriggerPopover.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/composer/ComposerTriggerPopover.stories.tsx)

## Public imports

```tsx
import { ComposerTriggerPopover } from "@alexgorbatchev/shadcn/assistant-ui/native/composer-trigger-popover";
```

## Supporting imports

```tsx
import { defaultDirectiveFormatter } from "@assistant-ui/react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Action behavior.
  action?: ActionBehaviorProps;
  // Label shown on the back button.
  backLabel?: string;
  // Insert-directive behavior.
  directive?: DirectiveBehaviorProps;
  // Label shown when no categories are available.
  emptyCategoriesLabel?: string;
  // Label shown when no items match.
  emptyItemsLabel?: string;
  // Fallback icon when no entry in `iconMap` matches.
  fallbackIcon?: IconComponent;
  // Maps icon keys to components. Items look up via `item.metadata?.icon`
  // (string); categories look up via their `id`.
  iconMap?: Record<string, IconComponent>;
  // Label shown while an async adapter is resolving items.
  loadingLabel?: string;
}
```

## Default component

```tsx
ComposerTriggerPopoverFixture
```

## Default args

```tsx
{ mode: "directive", onSelect: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### InsertDirective

```tsx
{}
```

### ExecuteAction

```tsx
{
    args: { mode: "action" }
}
```
