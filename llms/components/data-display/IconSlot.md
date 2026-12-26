# IconSlot

IconSlot keeps an icon or a state marker on the first line of the text beside it. Prefer `IconText` for an icon and one text. Use IconSlot in a row or grid with more columns, with `items-start`, or `items-baseline` when the row mixes text sizes.

Story: @alexgorbatchev/shadcn/components/data-display/IconSlot
Source: src/components/stories/data-display/IconSlot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/IconSlot.stories.tsx)

## Public imports

```tsx
import { IconSlot } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CheckIcon, CircleAlertIcon, ClockIcon } from "lucide-react";
```

## React example

```tsx
import { IconSlot } from "@alexgorbatchev/shadcn";
import { CheckIcon } from "lucide-react";

export function Example() {
  return (
    <span className="flex items-start gap-1 text-sm">
      <IconSlot pulse data-testid="slot">
        <CheckIcon className="size-4" />
      </IconSlot>
      Saved, not sent
    </span>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // As wide as the icon. By default a slot of a whole line is 16px wide, so icons of different sizes form a column.
  fit?: boolean;
  // The height of the slot, which matches the box of the text beside it: a whole line (`text`, the default), or the
  // capitals of one line (`cap`) beside text with `text-trim-cap` or `control-text-trim`.
  line?: IconSlotLine;
  // Fades the icon in and out while work it stands for runs, such as saving. With reduced motion it stays dimmed.
  pulse?: boolean;
  // Text size of the first line beside the icon, when the row itself does not set it.
  text?: IconSlotTextSize;
}
```

## Default component

```tsx
IconSlot
```

## Story controls

```tsx
{
    text: { control: "select", options: ["inherit", "sm", "base", "lg"] },
    line: { control: "select", options: ["text", "cap"] },
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### RowWithMoreColumns

```tsx
{
    render: (args) => (<ul className="flex w-72 flex-col gap-2 text-sm">
      {STEPS.map(({ icon, title, time }) => (<li key={title} className="flex items-start gap-2">
          <IconSlot {...args}>{icon}</IconSlot>
          <span className="min-w-0 flex-1">{title}</span>
          <span className="text-muted-foreground tabular-nums">{time}</span>
        </li>))}
    </ul>)
}
```

### Pulsing

```tsx
{
    args: { pulse: true },
    render: (args) => (<span className="flex items-start gap-1 text-sm">
      <IconSlot {...args} data-testid="slot">
        <CheckIcon className="size-4"/>
      </IconSlot>
      Saved, not sent
    </span>)
}
```
