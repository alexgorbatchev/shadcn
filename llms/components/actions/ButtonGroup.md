# ButtonGroup

Story: @alexgorbatchev/shadcn/components/actions/ButtonGroup
Source: src/components/stories/actions/ButtonGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/ButtonGroup.stories.tsx)

## Public imports

```tsx
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, Button, DirectionProvider, Field, FieldGroup, Input, Label, InputGroup, InputGroupInput, InputGroupAddon, InputGroupButton, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem, Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useId, useState } from "react";
import {
  ArchiveIcon,
  ArrowLeftRightIcon,
  ChevronDownIcon,
  EllipsisIcon,
  FlipHorizontalIcon,
  InfoIcon,
  PlayIcon,
  SaveIcon,
  SearchIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import type { Separator } from "@base-ui/react/separator";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  layout?: "content" | "equal" | null;
  orientation?: "horizontal" | "vertical" | null;
  // One size for every Button inside that names none, so the group's buttons share one height.
  size?: ButtonSize;
}
```

## Default component

```tsx
ButtonGroup
```

## Story controls

```tsx
{ orientation: { control: "select", options: ["horizontal", "vertical"] } }
```

## Default args

```tsx
{ "aria-label": "Document actions" }
```

## Default render

```tsx
(args) => (<ButtonGroup {...args}>
      <ButtonGroupText>Draft</ButtonGroupText>
      <Button variant="outline" onClick={onSave}>
        <SaveIcon aria-hidden="true" data-icon="inline-start"/>
        Save
      </Button>
      <ButtonGroupSeparator />
      <Button variant="outline">
        <EllipsisIcon aria-hidden="true" data-icon="inline-start"/>
        More
      </Button>
    </ButtonGroup>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### EqualWidthPads

```tsx
{
    args: { layout: "equal" },
    render: (args) => (<div data-testid="ButtonGroup--container" className="w-80">
      <ButtonGroup {...args}>
        {Array.from({ length: 8 }, (_, index) => (<Button key={index} variant="pad" size="content" disabled>
            {index + 1}
          </Button>))}
      </ButtonGroup>
    </div>)
}
```

### Horizontal

```tsx
{}
```

### Vertical

```tsx
{
    args: { orientation: "vertical" }
}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### NativeSeparatorCallback

```tsx
{
    render: (args) => {
        const [orientation, setOrientation] = useState<"horizontal" | "vertical">("vertical");
        return (<ButtonGroup {...args} orientation={orientation === "vertical" ? "horizontal" : "vertical"}>
        <Button onClick={() => setOrientation(orientation === "vertical" ? "horizontal" : "vertical")}>
          <FlipHorizontalIcon aria-hidden="true" data-icon="inline-start"/>
          Rotate separator
        </Button>
        <ButtonGroupSeparator orientation={orientation} className={separatorClassName} ref={separatorRef}/>
        <Button>
          <SaveIcon aria-hidden="true" data-icon="inline-start"/>
          Save
        </Button>
      </ButtonGroup>);
    }
}
```

### RightToLeft

```tsx
{
    render: (args) => {
        const [direction, setDirection] = useState<"ltr" | "rtl">("rtl");
        return (<DirectionProvider direction={direction}>
        <ButtonGroup {...args} dir={direction}>
          <Button variant="outline" onClick={() => setDirection(direction === "rtl" ? "ltr" : "rtl")}>
            <ArrowLeftRightIcon aria-hidden="true" data-icon="inline-start"/>
            Change direction
          </Button>
          <Button variant="outline">
            <SaveIcon aria-hidden="true" data-icon="inline-start"/>
            Save
          </Button>
        </ButtonGroup>
      </DirectionProvider>);
    }
}
```

### LabeledInput

```tsx
{
    render: (args) => {
        const id = useId();
        const [submitted, setSubmitted] = useState("");
        return (<form aria-label="Project search" className="w-80" onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(String(new FormData(event.currentTarget).get("query")));
            }}>
        <FieldGroup>
          <Field>
            <ButtonGroup {...args} className="w-full">
              <ButtonGroupText render={<Label htmlFor={id}/>}>Search</ButtonGroupText>
              <Input id={id} name="query" required/>
              <Button variant="outline" type="submit">
                <SearchIcon aria-hidden="true" data-icon="inline-start"/>
                Find
              </Button>
            </ButtonGroup>
          </Field>
          <output aria-label="Search result">{submitted}</output>
        </FieldGroup>
      </form>);
    }
}
```

### NestedInputGroup

```tsx
{
    render: (args) => {
        const [message, setMessage] = useState("");
        const [sent, setSent] = useState("");
        return (<FieldGroup>
        <Field>
          <ButtonGroup {...args} aria-label="Message composer">
            <ButtonGroup aria-label="Message actions">
              <Button variant="outline" onClick={() => setMessage("")}>
                <XIcon aria-hidden="true" data-icon="inline-start"/>
                Clear
              </Button>
            </ButtonGroup>
            <ButtonGroup aria-label="Message input">
              <InputGroup aria-label="Message entry">
                <InputGroupInput aria-label="Message" value={message} onValueChange={setMessage}/>
                <InputGroupAddon align="inline-end" aria-label="Send action">
                  <InputGroupButton disabled={!message} onClick={() => setSent(message)}>
                    <SendIcon aria-hidden="true" data-icon="inline-start"/>
                    Send
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </ButtonGroup>
          </ButtonGroup>
        </Field>
        <output aria-label="Sent message">{sent}</output>
      </FieldGroup>);
    }
}
```

### SmallButtons

```tsx
{
    render: (args) => (<div className="flex flex-col items-start gap-4">
      <ButtonGroup {...args}>
        <Button variant="outline" size="sm" onClick={onSave}>
          <SaveIcon aria-hidden="true" data-icon="inline-start"/>
          Save
        </Button>
        <Button variant="outline" size="sm">
          <ArchiveIcon aria-hidden="true" data-icon="inline-start"/>
          Archive
        </Button>
      </ButtonGroup>
      <Button variant="outline">
        <SaveIcon aria-hidden="true" data-icon="inline-start"/>
        Default size
      </Button>
    </div>)
}
```

### LargeButtons

```tsx
{
    render: (args) => (<div className="flex flex-col items-start gap-4">
      <ButtonGroup {...args}>
        <Button variant="outline" size="lg" onClick={onSave}>
          <SaveIcon aria-hidden="true" data-icon="inline-start"/>
          Save
        </Button>
        <Button variant="outline" size="lg">
          <ArchiveIcon aria-hidden="true" data-icon="inline-start"/>
          Archive
        </Button>
      </ButtonGroup>
      <Button variant="outline">
        <SaveIcon aria-hidden="true" data-icon="inline-start"/>
        Default size
      </Button>
    </div>)
}
```

### SplitDropdown

```tsx
{
    render: (args) => {
        const [result, setResult] = useState("Draft");
        return (<div className="flex flex-col items-start gap-4">
        <ButtonGroup {...args}>
          <Button onClick={() => setResult("Saved")}>
            <SaveIcon aria-hidden="true" data-icon="inline-start"/>
            Save
          </Button>
          <ButtonGroupSeparator />
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button />}>
              <ChevronDownIcon aria-hidden="true" data-icon="inline-start"/>
              Save options
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => setResult("Saved as copy")}>Save a copy</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
        <output aria-label="Save result">{result}</output>
      </div>);
    }
}
```

### WithSelect

```tsx
{
    render: (args) => (<ButtonGroup {...args}>
      <Select items={fixture_runtimes} defaultValue="bun">
        <SelectTrigger aria-label="Runtime">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup>
            {fixture_runtimes.map((runtime) => (<SelectItem key={runtime.label} value={runtime.value}>
                {runtime.label}
              </SelectItem>))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button variant="outline" onClick={onSave}>
        <PlayIcon aria-hidden="true" data-icon="inline-start"/>
        Run
      </Button>
    </ButtonGroup>)
}
```

### WithPopover

```tsx
{
    render: (args) => (<ButtonGroup {...args}>
      <Button variant="outline" onClick={onSave}>
        <PlayIcon aria-hidden="true" data-icon="inline-start"/>
        Run
      </Button>
      <Popover>
        <PopoverTrigger render={<Button variant="outline"/>}>
          <InfoIcon aria-hidden="true" data-icon="inline-start"/>
          Run details
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Local workspace</PopoverTitle>
            <PopoverDescription>Run the project using your selected runtime.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </ButtonGroup>)
}
```
