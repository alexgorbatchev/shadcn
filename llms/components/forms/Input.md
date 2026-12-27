# Input

Story: @alexgorbatchev/shadcn/components/forms/Input
Source: src/components/stories/forms/Input.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/Input.stories.tsx)

## Public imports

```tsx
import { Input, Field, FieldGroup, FieldLabel, FieldDescription, FieldError, Button, Badge, ButtonGroup, InputGroup, InputGroupInput, InputGroupAddon, InputGroupText, DirectionProvider, Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem, cn } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { BanIcon, PaperclipIcon, RotateCcwIcon, SaveIcon, SearchIcon } from "lucide-react";
import { useId, useState } from "react";
import type { InputState } from "@base-ui/react/input";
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
Input
```

## Default args

```tsx
{ placeholder: "alex@example.com", onChange: fn() }
```

## Default render

```tsx
(args) => {
    const storyId = useId();
    const { className, type } = args;
    const input = (<Input id={`${storyId}-input-demo`} aria-describedby={`${storyId}-input-help`} aria-errormessage={args["aria-invalid"] ? `${storyId}-input-error` : undefined} {...args} className={type === "file"
            ? (state) => cn("file:ps-6", typeof className === "function" ? className(state) : className)
            : className}/>);
    return (<Field data-invalid={args["aria-invalid"]} data-disabled={args.disabled}>
        <FieldLabel htmlFor={`${storyId}-input-demo`}>
          {args.type === "file" ? "Project file" : args.type === "password" ? "Password" : "Email"}
        </FieldLabel>
        {type === "file" ? (<div className="relative has-[:disabled]:text-muted-foreground">
            {input}
            <PaperclipIcon aria-hidden="true" className="pointer-events-none absolute start-2.5 top-1/2 size-3 -translate-y-1/2"/>
          </div>) : (input)}
        <FieldDescription id={`${storyId}-input-help`}>
          {args.type === "file"
            ? "Choose a plain text (.txt) file."
            : args.type === "password"
                ? "Enter the password for your account."
                : "Used for account notifications."}
        </FieldDescription>
        {args["aria-invalid"] && <FieldError id={`${storyId}-input-error`}>Check this value.</FieldError>}
      </Field>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Filled

```tsx
{
    args: { defaultValue: "alex@example.com" }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### Invalid

```tsx
{
    args: { "aria-invalid": true }
}
```

### ReadOnly

```tsx
{
    args: { readOnly: true, defaultValue: "Read only value" }
}
```

### Password

```tsx
{
    args: { type: "password", placeholder: undefined, autoComplete: "current-password" }
}
```

### FileUpload

```tsx
{
    args: { type: "file", placeholder: undefined, accept: ".txt" }
}
```

### NativeCallbacks

```tsx
{
    args: { className: (state: InputState) => (state.disabled ? "h-12" : "h-8") },
    render: function Render(args) {
        const [isDisabled, setIsDisabled] = useState(false);
        const id = useId();
        return (<Field>
        <FieldLabel htmlFor={id}>Callback input</FieldLabel>
        <Input {...args} id={id} disabled={isDisabled}/>
        <Button className="self-start" variant="outline" onClick={() => setIsDisabled(true)}>
          <BanIcon aria-hidden="true" data-icon="inline-start"/>
          Disable input
        </Button>
      </Field>);
    }
}
```

### NativeValueChange

```tsx
{
    args: { onValueChange: fn() }
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState("");
        return (<Field>
        <Input {...args} aria-label="Uppercase name" value={value} onValueChange={(nextValue) => setValue(nextValue.toUpperCase())}/>
        <output aria-label="Current name">{value}</output>
      </Field>);
    }
}
```

### NativeRenderAndRef

```tsx
{
    args: { render: <input data-testid="Input--custom"/>, ref: fn() }
}
```

### NativeEmailValidation

```tsx
{
    args: { type: "email", required: true }
}
```

### FormSubmissionAndReset

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [result, setResult] = useState("");
        return (<form aria-label="Profile form" className="flex w-full max-w-sm flex-col gap-4" onReset={() => setResult("")} onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={id}>Profile email</FieldLabel>
            <Input {...args} id={id} name="email" type="email" defaultValue="alex@example.com"/>
          </Field>
          <Field data-disabled>
            <FieldLabel htmlFor={id + "-disabled"}>Backup email</FieldLabel>
            <Input id={id + "-disabled"} name="omitted" disabled defaultValue="backup@example.com"/>
          </Field>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit">
              <SaveIcon aria-hidden="true" data-icon="inline-start"/>
              Save profile
            </Button>
            <Button type="reset" variant="outline">
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start"/>
              Reset profile
            </Button>
          </div>
          <SubmissionResult label="Saved profile" value={result}/>
        </FieldGroup>
      </form>);
    }
}
```

### InlineSearch

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [query, setQuery] = useState("");
        return (<form className="flex flex-col gap-4" aria-label="Project search" onSubmit={(event) => {
                event.preventDefault();
                setQuery(String(new FormData(event.currentTarget).get("query")));
            }}>
        <Field orientation="horizontal">
          <FieldLabel htmlFor={id} className="sr-only">
            Search projects
          </FieldLabel>
          <Input {...args} id={id} name="query" required placeholder="Project name"/>
          <Button type="submit">
            <SearchIcon aria-hidden="true" data-icon="inline-start"/>
            Search
          </Button>
        </Field>
        <output aria-label="Search query">{query}</output>
      </form>);
    }
}
```

### GridFields

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<FieldGroup className="grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel htmlFor={id + "-first"}>First name</FieldLabel>
          <Input {...args} id={id + "-first"}/>
        </Field>
        <Field>
          <FieldLabel htmlFor={id + "-last"}>Last name</FieldLabel>
          <Input {...args} id={id + "-last"}/>
        </Field>
      </FieldGroup>);
    }
}
```

### Required

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<Field>
        <FieldLabel htmlFor={id}>
          Project name <span aria-hidden>*</span>
        </FieldLabel>
        <Input {...args} id={id} required aria-describedby={id + "-help"}/>
        <FieldDescription id={id + "-help"}>A project name is required.</FieldDescription>
      </Field>);
    }
}
```

### WithBadge

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<Field>
        <FieldLabel htmlFor={id}>
          Webhook URL <Badge variant="secondary">Beta</Badge>
        </FieldLabel>
        <Input {...args} id={id} type="url" placeholder="https://example.com/webhook"/>
      </Field>);
    }
}
```

### WithInputGroup

```tsx
{
    render: function Render() {
        const id = useId();
        return (<Field>
        <FieldLabel htmlFor={id}>Website domain</FieldLabel>
        <InputGroup>
          <InputGroupInput id={id} aria-describedby={id + "-help"}/>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-help"}>Enter the domain without its protocol.</FieldDescription>
      </Field>);
    }
}
```

### WithButtonGroup

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [query, setQuery] = useState("");
        return (<form aria-label="Joined project search" className="flex w-full max-w-md flex-col gap-3" onSubmit={(event) => {
                event.preventDefault();
                setQuery(String(new FormData(event.currentTarget).get("query")));
            }}>
        <Field>
          <FieldLabel htmlFor={id}>Joined search</FieldLabel>
          <ButtonGroup>
            <Input {...args} id={id} name="query" required/>
            <Button type="submit" variant="outline">
              <SearchIcon aria-hidden="true" data-icon="inline-start"/>
              Find
            </Button>
          </ButtonGroup>
        </Field>
        <output aria-label="Joined search query" className="block wrap-anywhere text-sm text-muted-foreground">
          {query && (<>
              Search query <bdi>{query}</bdi>
            </>)}
        </output>
      </form>);
    }
}
```

### ProfileForm

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [result, setResult] = useState("");
        const [runtime, setRuntime] = useState<string | null>("bun");
        return (<form aria-label="Project profile" className="w-full max-w-80" onReset={() => {
                setRuntime("bun");
                setResult("");
            }} onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={id + "-name"}>Name</FieldLabel>
            <Input {...args} id={id + "-name"} name="name" placeholder="Alex Smith" autoComplete="name" required/>
          </Field>
          <Field>
            <FieldLabel htmlFor={id + "-email"}>Contact email</FieldLabel>
            <Input id={id + "-email"} type="email" name="email" placeholder="alex@example.com" autoComplete="email" aria-describedby={id + "-help"}/>
            <FieldDescription id={id + "-help"}>Used for project updates.</FieldDescription>
          </Field>
          <FieldGroup className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor={id + "-phone"}>Phone</FieldLabel>
              <Input id={id + "-phone"} type="tel" name="phone" placeholder="+1 555 0100" autoComplete="tel"/>
            </Field>
            <Field>
              <FieldLabel htmlFor={id + "-runtime"}>Runtime</FieldLabel>
              <Select items={fixture_runtimes} name="runtime" value={runtime} onValueChange={setRuntime}>
                <SelectTrigger id={id + "-runtime"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {fixture_runtimes.map((item) => (<SelectItem key={item.value ?? "placeholder"} value={item.value}>
                        {item.label}
                      </SelectItem>))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <Field>
            <FieldLabel htmlFor={id + "-address"}>Address</FieldLabel>
            <Input id={id + "-address"} name="address" placeholder="123 Main St" autoComplete="street-address"/>
          </Field>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit">
              <SaveIcon aria-hidden="true" data-icon="inline-start"/>
              Submit profile
            </Button>
            <Button type="reset" variant="outline">
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start"/>
              Reset
            </Button>
          </div>
          <SubmissionResult label="Submitted project profile" value={result}/>
        </FieldGroup>
      </form>);
    }
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl" },
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl" className="w-80">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```
