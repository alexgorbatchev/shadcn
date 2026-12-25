# JsonRenderForm

Story: @alexgorbatchev/shadcn/components/data-display/JsonRenderForm
Source: src/components/stories/data-display/JsonRenderForm.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/JsonRenderForm.stories.tsx)

## Public imports

```tsx
import { Button } from "@alexgorbatchev/shadcn";
import { components, JsonFieldValue, JsonFormProvider, stripRequiredMark, useJsonField, useJsonReveal, type JsonFormMode } from "@alexgorbatchev/shadcn/json-render";
import { componentDefinitions } from "@alexgorbatchev/shadcn/json-render/catalog";
```

## Supporting imports

```tsx
import { ArrowRightIcon } from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";
import { createStateStore, defineCatalog, type Spec } from "@json-render/core";
import { JSONUIProvider, Renderer, defineRegistry } from "@json-render/react";
import { schema } from "@json-render/react/schema";
import { z } from "zod";
```

## Default component

```tsx
JsonFormExample
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### RequiredAndMessages

```tsx
{
    args: {
        spec: answerSpec,
        state: { answers: { company: "", notes: "", plan: "", frequency: "", agree: false, alerts: false, volume: 0 } },
        errors: { "/answers/company": "Company name: Enter a name" },
    }
}
```

### HiddenLabels

```tsx
{
    args: {
        spec: answerSpec,
        state: { answers: { ...answers, company: "" } },
        hiddenLabels: ["/answers/company", "/answers/notes", "/answers/plan"],
    }
}
```

### HiddenLabelsReadOnly

```tsx
{
    args: { spec: answerSpec, state: { answers }, mode: "values", hiddenLabels: ["/answers/company"] }
}
```

### LockedKeepsReadingControls

```tsx
{
    args: { spec: answerSpec, state: { answers }, mode: "locked" }
}
```

### ReadOnlyValues

```tsx
{
    args: { spec: answerSpec, state: { answers }, mode: "values" }
}
```

### DropdownMenuChoice

```tsx
{
    args: { spec: answerSpec, state: { answers: {} } }
}
```

### RevealOpensHidingContainers

```tsx
{
    args: {
        reveal: ["inSection", "inTab"],
        spec: {
            root: "tabs",
            elements: {
                tabs: {
                    type: "Tabs",
                    props: {
                        tabs: [
                            { value: "overview", label: "Overview" },
                            { value: "decide", label: "Decide" },
                        ],
                    },
                    children: ["overview", "decide"],
                },
                overview: { type: "Text", props: { text: "Overview panel" } },
                decide: { type: "Stack", props: {}, children: ["inTab", "section"] },
                inTab: { type: "RevealProbe", props: { name: "inTab" } },
                section: { type: "Collapsible", props: { title: "Advanced" }, children: ["inSection"] },
                inSection: { type: "RevealProbe", props: { name: "inSection" } },
            },
        },
    }
}
```

### DefaultTagsAndNotSet

```tsx
{
    args: {
        spec: settingsSpec,
        state: { answers: { oncall: false, notify: null, budget: 5, risk: null, pilot: false, agree: false } },
        defaults: ["/answers/oncall", "/answers/budget", "/answers/pilot", "/answers/agree"],
        changed: ["/answers/budget"],
    }
}
```

### NotSetReadOnly

```tsx
{
    args: {
        spec: settingsSpec,
        state: { answers: { oncall: true, notify: null, budget: 5, risk: null, pilot: false, agree: false } },
        changed: ["/answers/budget"],
        mode: "values",
    }
}
```

### ToggleGroupQuestion

```tsx
{
    args: { spec: channelsSpec, state: { answers: { channels: "email" }, ui: { view: "list" } } }
}
```

### ToggleGroupQuestionValues

```tsx
{
    args: { spec: channelsSpec, state: { answers: { channels: "email,phone" }, ui: { view: "list" } }, mode: "values" }
}
```

### ToggleGroupOwnValidation

```tsx
{
    render: () => {
        const [store] = useState(() => createStateStore({ answers: { channels: "email" } }));
        return (<JSONUIProvider registry={registry} store={store}>
        <Renderer spec={channelsSpec} registry={registry}/>
      </JSONUIProvider>);
    }
}
```

### FieldValueHideLabelAndNarrowWrap

```tsx
{
    render: () => (<JsonFormProvider mode="values" defaults={["/answers/defaulted"]}>
      <FieldValueSamples />
    </JsonFormProvider>)
}
```
