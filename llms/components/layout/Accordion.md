# Accordion

Story: @alexgorbatchev/shadcn/components/layout/Accordion
Source: src/components/stories/layout/Accordion.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/Accordion.stories.tsx)

## Public imports

```tsx
import { Button, DirectionProvider, Card, CardContent, CardDescription, CardHeader, CardTitle, Accordion, AccordionItem, AccordionTrigger, AccordionContent, Collapsible, CollapsibleContent, CollapsibleTrigger, DensityProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { EyeIcon } from "lucide-react";
import { useState } from "react";
```

## React example

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Accordion>
      <AccordionItem value="install">
        <AccordionTrigger>How do I install the package?</AccordionTrigger>
        <AccordionContent>
          Install the package with Bun, import the theme, and scan the package output with
          Tailwind.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="density">
        <AccordionTrigger>Which densities are available?</AccordionTrigger>
        <AccordionContent>Compact and comfortable.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="disabled" disabled>
        <AccordionTrigger>Unavailable section</AccordionTrigger>
        <AccordionContent>This section is disabled.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
}
```

## Default component

```tsx
Accordion
```

## Default args

```tsx
{ onValueChange: fn() }
```

## Default render

```tsx
(args) => (<Accordion {...args}>
      <AccordionItem value="install">
        <AccordionTrigger>How do I install the package?</AccordionTrigger>
        <AccordionContent>
          Install the package with Bun, import the theme, and scan the package output with Tailwind.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="density">
        <AccordionTrigger>Which densities are available?</AccordionTrigger>
        <AccordionContent>Compact and comfortable.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="disabled" disabled>
        <AccordionTrigger>Unavailable section</AccordionTrigger>
        <AccordionContent>This section is disabled.</AccordionContent>
      </AccordionItem>
    </Accordion>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Closed

```tsx
{}
```

### Expanded

```tsx
{
    args: { defaultValue: ["install"] }
}
```

### Multiple

```tsx
{
    args: { multiple: true, defaultValue: ["install", "density"] }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### DisabledItem

```tsx
{}
```

### NativeRootCallback

```tsx
{
    args: { className: (state) => (state.value.length > 0 ? "gap-6" : "gap-2") }
}
```

### NativePartCallbacks

```tsx
{
    render: (args) => (<Accordion {...args}>
      <AccordionItem value="details" className={(state) => (state.open ? "p-6" : "p-2")}>
        <AccordionTrigger className={(state) => (state.open ? "h-12" : "h-8")}>Details</AccordionTrigger>
        <AccordionContent className={(state) => (state.open ? "min-h-16" : "min-h-0")}>More details.</AccordionContent>
      </AccordionItem>
    </Accordion>)
}
```

### PanelClassOwnership

```tsx
{
    render: (args) => (<Accordion {...args} defaultValue={["details"]}>
      <AccordionItem value="details">
        <AccordionTrigger>Details</AccordionTrigger>
        <AccordionContent className="min-h-16">More details.</AccordionContent>
      </AccordionItem>
    </Accordion>)
}
```

### KeepMounted

```tsx
{
    args: { keepMounted: true }
}
```

### HiddenUntilFound

```tsx
{
    args: { hiddenUntilFound: true }
}
```

### CancelledChange

```tsx
{
    args: { onValueChange: (_value, details) => details.cancel() }
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState<string[]>([]);
        return (<div className="flex flex-col gap-4">
        <Accordion {...args} value={value} onValueChange={setValue}>
          <AccordionItem value="details">
            <AccordionTrigger>Details</AccordionTrigger>
            <AccordionContent>More details.</AccordionContent>
          </AccordionItem>
        </Accordion>
        <output aria-label="Expanded sections">Expanded: {value.join(", ") || "none"}</output>
      </div>);
    }
}
```

### DynamicContent

```tsx
{
    render: function Render(args) {
        const [hasMore, setHasMore] = useState(false);
        return (<Accordion {...args} defaultValue={["details"]}>
        <AccordionItem value="details">
          <AccordionTrigger>Details</AccordionTrigger>
          <AccordionContent>
            <Button onClick={() => setHasMore(true)}>
              <EyeIcon data-icon="inline-start"/>
              Show more details
            </Button>
            {hasMore && (<p className="mt-3">
                Additional details.
                <br />
                Second line.
                <br />
                Third line.
                <br />
                Fourth line.
                <br />
                Fifth line.
              </p>)}
          </AccordionContent>
        </AccordionItem>
      </Accordion>);
    }
}
```

### RightToLeft

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <Accordion {...args} dir="rtl" lang="ar" className="w-80">
        <AccordionItem value="details">
          <AccordionTrigger>
            <span>كيف أثبّت الحزمة وأضبط سمة الألوان والكثافة فيها؟</span>
          </AccordionTrigger>
          <AccordionContent>استورد ملف السمة وافحص مخرجات الحزمة.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="density">
          <AccordionTrigger>ما الكثافات المتاحة؟</AccordionTrigger>
          <AccordionContent>المضغوطة والمريحة.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </DirectionProvider>)
}
```

### Borders

```tsx
{
    args: { defaultValue: ["install"] },
    render: (args) => (<Accordion {...args} className="w-80 border">
      <AccordionItem value="install" className="px-4">
        <AccordionTrigger>How do I install the package?</AccordionTrigger>
        <AccordionContent>Import the theme and scan the package output.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="density" className="px-4">
        <AccordionTrigger>Which densities are available?</AccordionTrigger>
        <AccordionContent>Compact and comfortable.</AccordionContent>
      </AccordionItem>
    </Accordion>)
}
```

### InCard

```tsx
{
    args: { defaultValue: ["install"] },
    render: (args, context) => (<Card className="w-80">
      <CardHeader>
        <CardTitle>Package setup</CardTitle>
        <CardDescription>Common installation questions.</CardDescription>
      </CardHeader>
      <CardContent>{meta.render?.(args, context)}</CardContent>
    </Card>)
}
```

### HeaderDensities

```tsx
{
    render: () => (<div className="flex w-72 flex-col gap-4">
      {DENSITIES.map((density) => (<DensityProvider key={density} density={density}>
          <div data-density={density} data-testid={density} className="flex flex-col gap-2">
            <Accordion>
              <AccordionItem value="short">
                <AccordionTrigger>Shipping</AccordionTrigger>
                <AccordionContent>Three to five days.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="long">
                <AccordionTrigger>Which countries can the workshop send a repaired bicycle to?</AccordionTrigger>
                <AccordionContent>Every country with a depot.</AccordionContent>
              </AccordionItem>
            </Accordion>
            <Collapsible>
              <CollapsibleTrigger variant="section">Shipping details</CollapsibleTrigger>
              <CollapsibleContent variant="section">Three to five days.</CollapsibleContent>
            </Collapsible>
          </div>
        </DensityProvider>))}
    </div>)
}
```

### InlineChevron

```tsx
{
    render: () => (<Accordion className="w-[40rem] max-w-full">
      <AccordionItem value="badges">
        <AccordionTrigger chevronPlacement="inline">Badge printing for the workshop</AccordionTrigger>
        <AccordionContent>Their team name, printed on the front.</AccordionContent>
      </AccordionItem>
    </Accordion>)
}
```

### NarrowWrappingAndNestedProse

```tsx
{
    render: () => (<div className="w-60" data-testid="narrow-accordion">
      <Accordion multiple defaultValue={["direct", "nested"]}>
        <AccordionItem value="direct">
          <AccordionTrigger>
            deployment-rollout-strategy-for-production-edge-workers-2026 with extra trailing words
          </AccordionTrigger>
          <AccordionContent>
            <p data-testid="direct-first">First direct paragraph.</p>
            <p data-testid="direct-second">Second direct paragraph.</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="nested">
          <AccordionTrigger>Nested typeset content</AccordionTrigger>
          <AccordionContent>
            <div className="typeset" data-testid="nested-prose">
              <p data-testid="nested-first">First nested paragraph.</p>
              <p data-testid="nested-second">Second nested paragraph.</p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>)
}
```

### TitleAndDate

```tsx
{
    render: () => (<Accordion className="w-80">
      <AccordionItem value="submitted">
        <AccordionTrigger line="text">
          <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] gap-x-4">
            <span>Submitted for transcription to the service in the office</span>
            <time className="font-normal text-muted-foreground">09:41</time>
          </span>
        </AccordionTrigger>
        <AccordionContent>The recording reached the service.</AccordionContent>
      </AccordionItem>
    </Accordion>)
}
```
