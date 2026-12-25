# EventForm

Story: @alexgorbatchev/shadcn/components/forms/EventForm
Source: src/components/stories/forms/EventForm.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/EventForm.stories.tsx)

## Public imports

```tsx
import { EventForm } from "@alexgorbatchev/shadcn/event-calendar";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  initialValue: EventDraft;
  label: string;
  onSave: (value: EventDraft) => void | Promise<void>;
  density?: Density;
  disabled?: boolean;
  onCancel?: (() => void);
}
```

## Default component

```tsx
EventForm
```

## Default args

```tsx
{ label: "Edit event", initialValue, onSave: fn(), onCancel: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### InvalidRange

```tsx
{
    args: { initialValue: { ...initialValue, end: new Date(2026, 9, 22, 9) } }
}
```

### ServerError

```tsx
{
    args: { onSave: fn(() => Promise.reject(new Error("Could not save."))) }
}
```

### UnknownError

```tsx
{
    args: { onSave: fn(() => Promise.reject("offline")), onCancel: undefined }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
