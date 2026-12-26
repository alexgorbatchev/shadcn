# ToolbarToggleChip

Story: @alexgorbatchev/shadcn/components/actions/ToolbarToggleChip
Source: src/components/stories/actions/ToolbarToggleChip.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/ToolbarToggleChip.stories.tsx)

## Public imports

```tsx
import { Toolbar, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, ToolbarToggleChip, type ToggleChipPressed } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ComponentProps, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The chip's name, which is also its accessible name.
  children: ReactNode;
  // Called with `true` when an unpressed or mixed chip is activated, `false` when a pressed one is.
  onPressedChange: (pressed: boolean) => void;
  pressed: ToggleChipPressed;
  analytics?: false | IAnalyticsOptions;
  className?: string;
  density?: Density;
  // Extra text after the name, such as "2 of 3"; it becomes part of the accessible name.
  detail?: ReactNode;
  // Disables activation while keeping the chip focusable and explaining why on focus or hover.
  disabledReason?: string;
  // Whether a pointer press moves focus to the chip. Turn it off where the chip acts on something another region owns,
  // such as a list whose keys should keep working after a click.
  focusOnPointer?: boolean;
  // Hides the name visually and keeps it as the accessible name, for compact swatches.
  hideLabel?: boolean;
  // A key that toggles the chip elsewhere, shown after the name and exposed as `aria-keyshortcuts`.
  shortcut?: string;
  // Whether Space activates the chip. Turn it off where Space belongs to the surrounding application, such as a player
  // whose transport key is Space; Enter still activates the chip, and Space reaches the application's listeners with its
  // default intact. The chip then carries `data-space-activates="false"` for key handlers that defer to native controls.
  spaceActivates?: boolean;
  // A CSS color drawn as a swatch before the name, for color choices.
  swatch?: string;
}
```

## Default component

```tsx
ToolbarToggleChip
```

## Default args

```tsx
{ children: "Dark", pressed: "mixed", detail: "2 of 3", shortcut: "k", onPressedChange: fn() }
```

## Default render

```tsx
function Example(args): ReactElement {
    const [pressed, setPressed] = useState<ToggleChipPressed>(args.pressed);
    return (<Toolbar aria-label="Tags" className="flex-wrap">
        <ToolbarToggleChip {...args} pressed={pressed} onPressedChange={(next) => {
            setPressed(next);
            args.onPressedChange(next);
        }}/>
        <ToolbarToggleChip pressed={false} onPressedChange={fn()} shortcut="b">
          Bright
        </ToolbarToggleChip>
      </Toolbar>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Mixed

```tsx
{}
```

### KeepsFocusAndSpace

```tsx
{
    args: { pressed: false, detail: undefined, focusOnPointer: false, spaceActivates: false },
    render: function Example(args): ReactElement {
        const onSpace = args.onPressedChange;
        return (<div onKeyDown={(event) => {
                // The application's own Space, which the chip leaves unprevented.
                if (event.key === " " && !event.defaultPrevented)
                    onSpace(false);
            }}>
        <button type="button">Outside</button>
        <Toolbar aria-label="Tags">
          <ToolbarToggleChip {...args} onPressedChange={args.onPressedChange}/>
        </Toolbar>
      </div>);
    }
}
```

### Swatches

```tsx
{
    render: function Example(): ReactElement {
        const [color, setColor] = useState<string | null>(null);
        const choices = [
            { name: "Red", swatch: "#e5484d", key: "1" },
            { name: "Orange", swatch: "#f76b15", key: "2" },
        ];
        return (<Toolbar aria-label="Color">
        {choices.map((choice) => (<ToolbarToggleChip key={choice.name} swatch={choice.swatch} shortcut={choice.key} hideLabel pressed={color === choice.name} onPressedChange={(next) => setColor(next ? choice.name : null)}>
            {choice.name}
          </ToolbarToggleChip>))}
      </Toolbar>);
    }
}
```

### DisabledWithReason

```tsx
{
    args: { pressed: false, detail: undefined, disabledReason: "One track at a time for now" }
}
```

### PressedCheck

```tsx
{
    args: { pressed: false, detail: undefined }
}
```

### BesideSelect

```tsx
{
    render: function Example(): ReactElement {
        const [onlyNew, setOnlyNew] = useState(true);
        const [onlyMine, setOnlyMine] = useState(false);
        const [order, setOrder] = useState("page");
        return (<Toolbar aria-label="Filter and sort" className="flex-wrap">
        <ToolbarToggleChip pressed={onlyNew} onPressedChange={setOnlyNew}>
          New
        </ToolbarToggleChip>
        <ToolbarToggleChip pressed={onlyMine} onPressedChange={setOnlyMine}>
          Mine
        </ToolbarToggleChip>
        <Select items={SORT_ORDERS} value={order} onValueChange={(next) => next && setOrder(next)}>
          <SelectTrigger size="sm" aria-label="Sort order">
            <SelectValue />
          </SelectTrigger>
          <SelectContent size="sm">
            {SORT_ORDERS.map(({ value, label }) => (<SelectItem key={value} value={value}>
                {label}
              </SelectItem>))}
          </SelectContent>
        </Select>
      </Toolbar>);
    }
}
```

### SwatchStates

```tsx
{
    render: function Example(): ReactElement {
        return (<Toolbar aria-label="Colors">
        <ControlledChip label="Red" swatch="#e5484d" hideLabel/>
        <ControlledChip label="Yellow" swatch="#ffe629" hideLabel/>
        <ControlledChip label="Navy" swatch="#1b2a4a"/>
      </Toolbar>);
    }
}
```

### IndicatorOnCaps

```tsx
{
    render: () => alignedChips
}
```

### IndicatorOnCapsNeutral

```tsx
{
    globals: { preset: "shadcn" },
    render: () => alignedChips
}
```

### StableAcrossStates

```tsx
{
    render: function Example(): ReactElement {
        return (<div className="flex flex-col items-start gap-4">
        <Toolbar aria-label="Comfortable filters" density="comfortable">
          <ControlledChip label="Earliest"/>
          <ControlledChip label="Red" swatch="#d94f4f" hideLabel/>
        </Toolbar>
        <Toolbar aria-label="Compact filters" density="compact">
          <ControlledChip label="Latest"/>
        </Toolbar>
      </div>);
    }
}
```
