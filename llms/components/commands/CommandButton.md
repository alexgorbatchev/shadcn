# CommandButton

Story: @alexgorbatchev/shadcn/components/commands/CommandButton
Source: src/components/stories/commands/CommandButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/commands/CommandButton.stories.tsx)

## Public imports

```tsx
import { CommandButton } from "@alexgorbatchev/shadcn/shortcuts";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  commandId: string;
  align?: "start" | "center" | "end" | null;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  fullWidth?: boolean | null;
  // Where the keys show: beside the label, in a tooltip with the command's name, or nowhere.
  hint?: "inline" | "none" | "tooltip";
  // How far around the button a press still counts. `control` (default) follows the density: the painted button, and
  // at least 44px at touch density. `large` takes at least 44px at every density, for a small button that stands alone
  // over other content, such as a carousel arrow. Leave it out where other controls sit within a few pixels.
  hitArea?: "control" | "large";
  // Shows a spinner in place of the leading icon and blocks activation while the action it started runs. The button
  // keeps its accessible name and keyboard focus, and reports `aria-busy`.
  loading?: boolean;
  size?: "default" | "content" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null;
  truncate?: boolean | null;
  variant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
}
```

## Default component

```tsx
CommandButton
```

## Default args

```tsx
{ commandId: "delete", variant: "outline" }
```

## Default render

```tsx
(args) => (<CommandStory>
      <div>
        <CommandButton {...args}/>
      </div>
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Icon

```tsx
{
    args: { size: "icon" }
}
```

### NotOffered

```tsx
{
    args: { commandId: "missing" }
}
```
