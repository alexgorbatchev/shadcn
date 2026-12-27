# Fade

Fade brings its content in and dims it afterwards, such as the entries of a live feed that age. `enter` is `none`, `fade`, or `drop`, which also moves the content down from just above; with reduced motion `drop` only fades. `opacity` runs from 0 to 1 and eases to a new value. It has no look or layout of its own, and `render` makes it another element, such as `<li>`. Text loses contrast as it fades, so fade only what a person no longer has to read.

Story: @alexgorbatchev/shadcn/components/feedback/Fade
Source: src/components/stories/feedback/Fade.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/Fade.stories.tsx)

## Public imports

```tsx
import { Button, Fade, Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import { PlusIcon } from "lucide-react";
```

## React example

```tsx
import { Fade } from "@alexgorbatchev/shadcn";

export function Example() {
  return <Fade opacity={0.8}>Deployment finished</Fade>;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // How the content arrives when it mounts: at once, by fading in, or by fading in while it drops from just above.
  enter?: FadeEnter;
  // How strongly the content shows, from 0 to 1. A change eases over half a second, so an entry can dim in steps as it
  // ages. Text loses contrast as it fades: fade only what a person no longer has to read.
  opacity?: number;
}
```

## Default component

```tsx
Fade
```

## Story controls

```tsx
{
    enter: { control: "select", options: ["none", "fade", "drop"] },
    opacity: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
}
```

## Default args

```tsx
{ children: "Deployment finished" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Dimmed

```tsx
{
    args: { opacity: 0.8 }
}
```

### Feed

```tsx
{
    render: function Render() {
        const [entries, setEntries] = useState(["Build started"]);
        return (<div className="flex w-64 flex-col items-start gap-2">
        <Button onClick={() => setEntries((held) => [`Build ${held.length + 1} started`, ...held])}>
          <PlusIcon aria-hidden="true"/>
          Add an entry
        </Button>
        <ul aria-label="Latest events" className="flex w-full flex-col gap-1">
          {entries.map((entry, index) => (<Fade key={entry} render={<li />} enter="drop" opacity={Math.max(0.7, 1 - index * 0.1)}>
              <Text render={<span />}>{entry}</Text>
            </Fade>))}
        </ul>
      </div>);
    }
}
```
