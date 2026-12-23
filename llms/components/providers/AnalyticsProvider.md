# AnalyticsProvider

Story: @alexgorbatchev/shadcn/components/providers/AnalyticsProvider
Source: src/components/stories/providers/AnalyticsProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/AnalyticsProvider.stories.tsx)

## Public imports

```tsx
import { AnalyticsProvider, AnalyticsScope } from "@alexgorbatchev/shadcn/analytics";
import { Button, Input } from "@alexgorbatchev/shadcn";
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
(args) => (<AnalyticsProvider {...args}>
      <AnalyticsScope name="preferences" properties={{ surface: "settings" }}>
        <div className="grid max-w-sm gap-3">
          <Input aria-label="Display name" analytics={{ id: "display-name" }}/>
          <Button analytics={{ id: "save-preferences" }}>Save preferences</Button>
          <Button analytics={false} variant="outline">
            Untracked action
          </Button>
        </div>
      </AnalyticsScope>
    </AnalyticsProvider>)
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
