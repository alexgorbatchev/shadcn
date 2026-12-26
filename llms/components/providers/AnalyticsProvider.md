# AnalyticsProvider

Story: @alexgorbatchev/shadcn/components/providers/AnalyticsProvider
Source: src/components/stories/providers/AnalyticsProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/AnalyticsProvider.stories.tsx)

## Public imports

```tsx
import { AnalyticsProvider, AnalyticsScope } from "@alexgorbatchev/shadcn/analytics";
import { Button, Input, Field, FieldLabel } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CheckIcon, PlayIcon } from "lucide-react";
import { useId } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  transport: IAnalyticsTransport;
  enabled?: boolean;
  filter?: ((event: UIAnalyticsEvent) => boolean);
  onError?: ((error: unknown) => void);
}
```

## Default component

```tsx
AnalyticsProvider
```

## Default args

```tsx
{ transport: { track: fn() }, enabled: true }
```

## Default render

```tsx
(args) => {
    const inputId = useId();
    return (<AnalyticsProvider {...args}>
        <AnalyticsScope name="preferences" properties={{ surface: "settings" }}>
          <div className="grid max-w-sm gap-3">
            <Field>
              <FieldLabel htmlFor={inputId}>Display name</FieldLabel>
              <Input id={inputId} analytics={{ id: "display-name" }}/>
            </Field>
            <Button analytics={{ id: "save-preferences" }}>
              <CheckIcon data-icon="inline-start"/>
              Save preferences
            </Button>
            <Button analytics={false} variant="outline">
              <PlayIcon data-icon="inline-start"/>
              Untracked action
            </Button>
          </div>
        </AnalyticsScope>
      </AnalyticsProvider>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ConfigurableTransport

```tsx
{}
```

### Disabled

```tsx
{
    args: { enabled: false, transport: { track: fn() } }
}
```
