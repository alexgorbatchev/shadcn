# CommandPalette

Story: @alexgorbatchev/shadcn/components/commands/CommandPalette
Source: src/components/stories/commands/CommandPalette.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/commands/CommandPalette.stories.tsx)

## Public imports

```tsx
import { CommandPalette } from "@alexgorbatchev/shadcn/command-palette";
import { CommandButton } from "@alexgorbatchev/shadcn/shortcuts";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  group?: string;
  // The most items a group shows. Defaults to 50.
  groupLimit?: number;
  placeholder?: string;
  recentHeading?: string;
  // How many recent commands head the list before anything is typed. Defaults to 5; 0 leaves them out.
  recentLimit?: number;
  // Shown when nothing matches.
  renderEmpty?: ((query: string) => ReactNode);
  // Replaces what a row shows; the palette keeps the row itself, its keys and its reason.
  renderItem?: ((item: IPaletteItem) => ReactNode);
  // How long typing must pause before sources are asked, in milliseconds. Defaults to 120.
  searchDelay?: number;
  // The shortcuts that open the palette, and close it again. Defaults to `Mod+K`.
  shortcuts?: readonly string[];
  title?: string;
}
```

## Default component

```tsx
CommandPalette
```

## Default render

```tsx
(args) => (<CommandStory>
      <CommandButton commandId="palette.open" variant="outline"/>
      <CommandPalette {...args}/>
    </CommandStory>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Toggles

```tsx
{}
```

### Unavailable

```tsx
{}
```

### Options

```tsx
{}
```

### AppContent

```tsx
{
    args: { placeholder: "Search commands and drawings…", searchDelay: 0 }
}
```

### FailedSearch

```tsx
{
    args: { searchDelay: 0 }
}
```

### CustomRows

```tsx
{
    args: {
        title: "What next?",
        renderItem: ({ entry }) => (<span className="flex-1">
        {entry.group}: <strong>{entry.label}</strong>
      </span>),
        renderEmpty: () => "Try another word.",
    }
}
```
