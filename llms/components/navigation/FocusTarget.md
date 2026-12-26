# FocusTarget

FocusTarget is content the app moves focus to, such as the message a link opens, so the next Tab and a screen reader continue from there. The Tab key skips it and it draws no focus ring, because nothing on it can be operated. Set `marked` to show where a jump landed with the two-tone mark. Pass `render` for a semantic element, such as `render={<li />}`.

Story: @alexgorbatchev/shadcn/components/navigation/FocusTarget
Source: src/components/stories/navigation/FocusTarget.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/FocusTarget.stories.tsx)

## Public imports

```tsx
import { Button, FocusTarget, Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useRef, useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // Draws the two-tone mark of a jump target around the content, until the app clears it.
  marked?: boolean;
}
```

## Default component

```tsx
FocusTarget
```

## Default args

```tsx
{ children: "The message the link opened." }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: (args) => <FocusTarget {...args} data-testid="target"/>
}
```

### Marked

```tsx
{
    render: () => <JumpExample />
}
```
