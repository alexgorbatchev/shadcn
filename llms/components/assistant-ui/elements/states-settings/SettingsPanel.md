# SettingsPanel

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/SettingsPanel
Source: src/components/stories/assistant-ui/elements/states-settings/SettingsPanel.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/states-settings/SettingsPanel.stories.tsx)

## Public imports

```tsx
import { SettingsPanel } from "@alexgorbatchev/shadcn/assistant-ui/settings-panel";
```

## React example

```tsx
import { SettingsPanel } from "@alexgorbatchev/shadcn/assistant-ui/settings-panel";

export function Example() {
  return (
    <SettingsPanel
      model="Fast"
      models={["Fast", "Deep"]}
      systemPrompt="Review project source"
      temperature={0.5}
      toggles={[
        { key: "sources", label: "Include sources", detail: "Cite references", on: true },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  model: string;
  models: readonly string[];
  systemPrompt: string;
  temperature: number;
  toggles: readonly ISettingToggle[];
  onModelChange?: ((model: string) => void);
  onSystemPromptChange?: ((prompt: string) => void);
  onTemperatureChange?: ((temperature: number) => void);
  onToggle?: ((key: string) => void);
}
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
