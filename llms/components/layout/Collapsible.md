# Collapsible

Story: @alexgorbatchev/shadcn/components/layout/Collapsible
Source: src/components/stories/layout/Collapsible.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/Collapsible.stories.tsx)

## Public imports

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Field, FieldGroup, FieldLabel, Input } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useId, useState } from "react";
import { ChevronDownIcon, ChevronsUpDownIcon, FolderIcon, InfoIcon } from "lucide-react";
```

## React example

```tsx
import {
  Collapsible,
  CollapsibleTrigger,
  Button,
  CollapsibleContent,
} from "@alexgorbatchev/shadcn";
import { InfoIcon } from "lucide-react";

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button variant="outline" />}>
        <InfoIcon data-icon="inline-start" />
        Shipping details
      </CollapsibleTrigger>
      <CollapsibleContent>Delivery takes 3–5 business days.</CollapsibleContent>
    </Collapsible>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
}
```

## Default component

```tsx
Collapsible
```

## Default args

```tsx
{ onOpenChange: fn() }
```

## Default render

```tsx
(args) => (<Collapsible {...args}>
      <CollapsibleTrigger render={<Button variant="outline"/>}>
        <InfoIcon data-icon="inline-start"/>
        Shipping details
      </CollapsibleTrigger>
      <CollapsibleContent>Delivery takes 3–5 business days.</CollapsibleContent>
    </Collapsible>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Closed

```tsx
{}
```

### Open

```tsx
{
    args: { defaultOpen: true, onOpenChange: undefined },
    beforeEach: () => {
        const warnings = spyOn(console, "warn");
        return () => warnings.mockRestore();
    }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### Basic

```tsx
{
    render: (args) => (<Card className="w-80">
      <CardHeader>
        <CardTitle>Product</CardTitle>
        <CardDescription>Inspect the product details.</CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible {...args}>
          <CollapsibleTrigger render={<Button variant="outline" className="w-full justify-between"/>}>
            <span>Product details</span>
            <ChevronDownIcon aria-hidden="true" data-icon="inline-end"/>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-start gap-2 py-2">
            <p>Delivery includes installation.</p>
            <Button variant="outline">
              <InfoIcon data-icon="inline-start"/>
              Learn more
            </Button>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>)
}
```

### Section

```tsx
{
    render: (args) => (<Collapsible {...args} className="w-80">
      <CollapsibleTrigger variant="section">Shipping details</CollapsibleTrigger>
      <CollapsibleContent variant="section">Delivery takes 3–5 business days.</CollapsibleContent>
    </Collapsible>)
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [isOpen, setIsOpen] = useState(false);
        return (<div className="flex flex-col gap-2">
        <Button onClick={() => setIsOpen(!isOpen)}>
          <ChevronsUpDownIcon data-icon="inline-start"/>
          Change disclosure state
        </Button>
        <Collapsible {...args} open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger render={<Button variant="outline"/>}>
            <InfoIcon data-icon="inline-start"/>
            Shipping details
          </CollapsibleTrigger>
          <CollapsibleContent>Delivery takes 3–5 business days.</CollapsibleContent>
        </Collapsible>
        <output aria-label="Disclosure state">{String(isOpen)}</output>
      </div>);
    }
}
```

### Settings

```tsx
{
    render: function Render() {
        const id = useId();
        const [isOpen, setIsOpen] = useState(false);
        return (<Card className="w-80">
        <CardHeader>
          <CardTitle>Corner radius</CardTitle>
          <CardDescription>Adjust individual corners.</CardDescription>
        </CardHeader>
        <CardContent>
          <Collapsible open={isOpen} onOpenChange={setIsOpen} className="flex items-start gap-2">
            <FieldGroup className="grid w-full grid-cols-2 gap-2">
              <Field>
                <FieldLabel htmlFor={`${id}-top-left`}>Top left</FieldLabel>
                <Input id={`${id}-top-left`} type="number" defaultValue={0}/>
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-top-right`}>Top right</FieldLabel>
                <Input id={`${id}-top-right`} type="number" defaultValue={0}/>
              </Field>
              <CollapsibleContent className="col-span-full grid grid-cols-subgrid gap-2">
                <Field>
                  <FieldLabel htmlFor={`${id}-bottom-left`}>Bottom left</FieldLabel>
                  <Input id={`${id}-bottom-left`} type="number" defaultValue={0}/>
                </Field>
                <Field>
                  <FieldLabel htmlFor={`${id}-bottom-right`}>Bottom right</FieldLabel>
                  <Input id={`${id}-bottom-right`} type="number" defaultValue={0}/>
                </Field>
              </CollapsibleContent>
            </FieldGroup>
            <CollapsibleTrigger render={<Button variant="outline" size="icon"/>} aria-label="Toggle individual corners">
              <ChevronDownIcon aria-hidden="true"/>
            </CollapsibleTrigger>
          </Collapsible>
        </CardContent>
      </Card>);
    }
}
```

### FileTree

```tsx
{
    render: function Render() {
        const [selected, setSelected] = useState("");
        return (<div className="flex w-80 flex-col gap-2">
        <ul aria-label="Project files">
          <li>
            <Collapsible>
              <CollapsibleTrigger render={<Button variant="outline"/>}>
                <FolderIcon aria-hidden="true" data-icon="inline-start"/>
                components
              </CollapsibleTrigger>
              <CollapsibleContent className="ms-4">
                <ul>
                  <li>
                    <Collapsible>
                      <CollapsibleTrigger render={<Button variant="outline"/>}>
                        <FolderIcon aria-hidden="true" data-icon="inline-start"/>
                        ui
                      </CollapsibleTrigger>
                      <CollapsibleContent className="ms-4">
                        <ul>
                          <li>
                            <Button variant="ghost" onClick={() => setSelected("Button.tsx")}>
                              Button.tsx
                            </Button>
                          </li>
                        </ul>
                      </CollapsibleContent>
                    </Collapsible>
                  </li>
                </ul>
              </CollapsibleContent>
            </Collapsible>
          </li>
        </ul>
        <output aria-label="Selected file">{selected}</output>
      </div>);
    }
}
```

### RightToLeft

```tsx
{
    render: (args) => (<Card className="w-80">
      <CardHeader>
        <CardTitle>Product</CardTitle>
        <CardDescription>Inspect the product details.</CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible {...args}>
          <CollapsibleTrigger render={<Button variant="outline" className="w-full justify-between"/>}>
            <span>Product details</span>
            <ChevronDownIcon aria-hidden="true" data-icon="inline-end"/>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-start gap-2 py-2">
            <p>Delivery includes installation.</p>
            <Button variant="outline">
              <InfoIcon data-icon="inline-start"/>
              Learn more
            </Button>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>),
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```
