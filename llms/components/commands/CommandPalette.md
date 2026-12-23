# CommandPalette

Story: @alexgorbatchev/shadcn/components/commands/CommandPalette
Source: src/components/stories/commands/CommandPalette.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/commands/CommandPalette.stories.tsx)

## Public imports

```tsx
import { CommandPalette } from "@alexgorbatchev/shadcn/command-palette";
import { CommandButton } from "@alexgorbatchev/shadcn/shortcuts";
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
