# SettingsPanel

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/SettingsPanel
Source: src/components/stories/assistant-ui/elements/states-settings/SettingsPanel.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/SettingsPanel.stories.tsx)

## Public imports

```tsx
import { SettingsPanel } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
SettingsPanel
```

## Default render

```tsx
(args) => <SettingsPanel {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        model: "Fast",
        models: ["Fast", "Deep"],
        systemPrompt: "Review project source",
        temperature: 0.5,
        toggles: [{ key: "sources", label: "Include sources", detail: "Cite references", on: true }],
        onModelChange: fn(),
        onSystemPromptChange: fn(),
        onTemperatureChange: fn(),
        onToggle: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        model: "Fast",
        models: ["Fast", "Deep"],
        systemPrompt: "Review project source",
        temperature: 0.5,
        toggles: [{ key: "sources", label: "Include sources", detail: "Cite references", on: true }],
        onModelChange: fn(),
        onSystemPromptChange: fn(),
        onTemperatureChange: fn(),
        onToggle: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        model: "Fast",
        models: ["Fast", "Deep"],
        systemPrompt: "Review project source",
        temperature: 0.5,
        toggles: [{ key: "sources", label: "Include sources", detail: "Cite references", on: true }],
        onModelChange: fn(),
        onSystemPromptChange: fn(),
        onTemperatureChange: fn(),
        onToggle: fn(),
    },
    globals: { theme: "dark" }
}
```

### ReadOnly

```tsx
{
    args: { ...Default.args, onToggle: undefined }
}
```

### ReadOnlyModel

```tsx
{
    args: { ...Default.args, onModelChange: undefined, onSystemPromptChange: undefined }
}
```
