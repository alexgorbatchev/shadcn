# CommandPalette

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/CommandPalette
Source: src/components/stories/assistant-ui/elements/composer/CommandPalette.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/CommandPalette.stories.tsx)

## Public imports

```tsx
import { CommandPalette } from "@alexgorbatchev/shadcn/assistant-ui/command-palette";
```

## Supporting imports

```tsx
import { DownloadIcon, MessageSquarePlusIcon, SettingsIcon } from "lucide-react";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeId: string;
  commands: readonly IPaletteCommand[];
  query: string;
  onActiveChange?: ((id: string) => void);
  onQueryChange?: ((query: string) => void);
  onRun?: ((id: string) => void);
}
```

## Default component

```tsx
CommandPalette
```

## Default args

```tsx
{
    commands: [
        {
            id: "new",
            icon: MessageSquarePlusIcon,
            label: "New conversation",
            group: "Conversations",
            keys: ["Ctrl", "N"],
        },
        { id: "export", icon: DownloadIcon, label: "Export conversation", group: "Conversations", keys: [] },
        { id: "settings", icon: SettingsIcon, label: "Open settings", group: "Settings", keys: ["Ctrl", ","] },
    ],
    query: "",
    activeId: "new",
    onQueryChange: fn(),
    onActiveChange: fn(),
    onRun: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SearchAndRun

```tsx
{
    render: function Render(args) {
        const [query, setQuery] = useState(args.query);
        const [activeId, setActiveId] = useState(args.activeId);
        return (<CommandPalette {...args} query={query} activeId={activeId} onQueryChange={(value) => {
                args.onQueryChange?.(value);
                setQuery(value);
            }} onActiveChange={(id) => {
                args.onActiveChange?.(id);
                setActiveId(id);
            }}/>);
    }
}
```

### NoMatches

```tsx
{
    args: { query: "missing" }
}
```

### ReadOnly

```tsx
{
    args: { onRun: undefined, onQueryChange: undefined }
}
```
