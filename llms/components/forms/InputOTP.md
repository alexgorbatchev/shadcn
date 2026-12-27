# InputOTP

Story: @alexgorbatchev/shadcn/components/forms/InputOTP
Source: src/components/stories/forms/InputOTP.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/InputOTP.stories.tsx)

## Public imports

```tsx
import { DirectionProvider, Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Button, cn } from "@alexgorbatchev/shadcn";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@alexgorbatchev/shadcn/input-otp";
```

## Supporting imports

```tsx
import { CheckIcon, PencilIcon, RotateCcwIcon, Undo2Icon } from "lucide-react";
import type { ComponentProps } from "react";
import { useId, useRef, useState } from "react";
import { z } from "zod";
import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  // Rewrites pasted text before it fills the slots. By default spaces and hyphens are dropped, so a code copied as
  // "123-456" or "123 456" fills every slot. Pass your own function for codes that contain them.
  pasteTransformer?: (((pasted: string) => string) & ((pasted: string) => string));
}
```

## Default component

```tsx
InputOTP
```

## Story controls

```tsx
{ density: { control: "select", options: ["compact", "comfortable"] } }
```

## Default args

```tsx
{ maxLength: 6, "aria-label": "Verification code", pattern: REGEXP_ONLY_DIGITS, onComplete: fn() }
```

## Default render

```tsx
(args) => (<InputOTP {...args}>
      <InputOTPGroup>
        <InputOTPSlot index={0}/>
        <InputOTPSlot index={1}/>
        <InputOTPSlot index={2}/>
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3}/>
        <InputOTPSlot index={4}/>
        <InputOTPSlot index={5}/>
      </InputOTPGroup>
    </InputOTP>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### Disabled

```tsx
{
    args: { disabled: true, value: "123456" }
}
```

### Placeholder

```tsx
{
    args: { placeholder: "000000" }
}
```

### Paste

```tsx
{}
```

### PasteTransformer

```tsx
{
    args: { pasteTransformer: (text: string) => /\d{6}/.exec(text)?.[0] ?? "" }
}
```

### Invalid

```tsx
{
    args: { "aria-invalid": true, "aria-describedby": "otp-error" },
    render: (args) => (<div className="flex flex-col gap-panel">
      <InputOTP {...args}>
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
        </InputOTPGroup>
      </InputOTP>
      <p id="otp-error">The code has expired.</p>
    </div>)
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState("");
        return (<div className="flex flex-col items-start gap-panel">
        <InputOTP {...args} value={value} onChange={setValue}>
          <InputOTPGroup>
            {Array.from({ length: 6 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
          </InputOTPGroup>
        </InputOTP>
        <output aria-label="Current code">{value}</output>
        <Button onClick={() => setValue("")}>
          <Undo2Icon data-icon="inline-start"/>
          Reset code
        </Button>
      </div>);
    }
}
```

### DefaultValue

```tsx
{
    args: { defaultValue: "123456", onChange: fn() },
    render: function Render(args) {
        const [defaultValue, setDefaultValue] = useState(args.defaultValue);
        return (<div className="flex flex-col items-start gap-panel">
        <InputOTP {...args} defaultValue={defaultValue} name="code">
          <InputOTPGroup>
            {Array.from({ length: 6 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
          </InputOTPGroup>
        </InputOTP>
        <Button onClick={() => setDefaultValue("654321")}>
          <PencilIcon data-icon="inline-start"/>
          Change initial code
        </Button>
      </div>);
    }
}
```

### RenderCallback

```tsx
{
    render: () => (<InputOTP maxLength={4} aria-label="PIN" render={({ slots }) => (<div className="flex gap-control-gap">
          {slots.map((slot, index) => (<span key={index} aria-hidden="true" className={cn("flex size-control items-center justify-center rounded-sm border border-input", slot.isActive && "border-focus")}>
              {slot.char ?? slot.placeholderChar}
              {slot.hasFakeCaret && <span className="h-4 w-px bg-foreground"/>}
            </span>))}
        </div>)}/>)
}
```

### RightToLeft

```tsx
{
    render: (args) => (<InputOTP {...args} dir="rtl">
      <InputOTPGroup>
        {Array.from({ length: 6 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
      </InputOTPGroup>
    </InputOTP>)
}
```

### FourDigits

```tsx
{
    args: { maxLength: 4 },
    render: (args) => (<InputOTP {...args}>
      <InputOTPGroup>
        {Array.from({ length: 4 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
      </InputOTPGroup>
    </InputOTP>)
}
```

### RightToLeftFourDigits

```tsx
{
    args: { maxLength: 4 },
    render: (args) => (<InputOTP {...args}>
      <InputOTPGroup>
        {Array.from({ length: 4 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
      </InputOTPGroup>
    </InputOTP>),
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### Alphanumeric

```tsx
{
    args: { maxLength: 6, pattern: REGEXP_ONLY_DIGITS_AND_CHARS, inputMode: "text" },
    render: (args) => (<InputOTP {...args}>
      <InputOTPGroup>
        {Array.from({ length: 6 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
      </InputOTPGroup>
    </InputOTP>)
}
```

### RightToLeftAlphanumeric

```tsx
{
    args: { maxLength: 6, pattern: REGEXP_ONLY_DIGITS_AND_CHARS, inputMode: "text" },
    render: (args) => (<InputOTP {...args}>
      <InputOTPGroup>
        {Array.from({ length: 6 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
      </InputOTPGroup>
    </InputOTP>),
    decorators: RightToLeftFourDigits.decorators
}
```

### Form

```tsx
{
    render: function Render(args) {
        const id = useId(), errorId = useId(), descriptionId = useId();
        const [value, setValue] = useState(""), [isInvalid, setInvalid] = useState(false), [result, setResult] = useState("Not verified");
        const inputRef = useRef<HTMLInputElement>(null);
        return (<form className="flex flex-col items-start gap-4" aria-label="Verify login" onSubmit={(event) => {
                event.preventDefault();
                const code = otpFormSchema.safeParse(new FormData(event.currentTarget).get("code"));
                setInvalid(!code.success);
                if (code.success) {
                    setResult(`Verified ${code.data}`);
                }
                else {
                    inputRef.current?.focus();
                }
            }} onReset={() => {
                setValue("");
                setInvalid(false);
            }}>
        <Card className="w-80 max-w-full">
          <CardHeader>
            <CardTitle>Verify your login</CardTitle>
            <CardDescription>Enter the code sent to m@example.com.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={id}>Login code</FieldLabel>
                <InputOTP {...args} ref={inputRef} id={id} name="code" aria-label={undefined} value={value} onChange={(next) => {
                setValue(next);
                setInvalid(false);
            }} required aria-invalid={isInvalid || undefined} aria-errormessage={isInvalid ? errorId : undefined} aria-describedby={descriptionId} onInvalid={() => setInvalid(true)}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0}/>
                    <InputOTPSlot index={1}/>
                    <InputOTPSlot index={2}/>
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3}/>
                    <InputOTPSlot index={4}/>
                    <InputOTPSlot index={5}/>
                  </InputOTPGroup>
                </InputOTP>
                <FieldDescription id={descriptionId}>Use the six-digit verification code.</FieldDescription>
                {isInvalid && <FieldError id={errorId}>Enter all six digits.</FieldError>}
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button type="submit">
              <CheckIcon data-icon="inline-start"/>
              Verify code
            </Button>
            <Button type="reset" variant="outline">
              <Undo2Icon data-icon="inline-start"/>
              Reset
            </Button>
            <Button type="button" variant="ghost" onClick={() => {
                setValue("");
                setInvalid(false);
                setResult("Code resent");
            }}>
              <RotateCcwIcon data-icon="inline-start"/>
              Resend code
            </Button>
          </CardFooter>
        </Card>
        <output aria-label="Verification result">{result}</output>
      </form>);
    }
}
```

### NarrowColumn

```tsx
{
    render: (args) => (<div className="w-48">
      <InputOTP {...args} maxLength={8}>
        <InputOTPGroup>
          {Array.from({ length: 8 }, (_, index) => (<InputOTPSlot key={index} index={index}/>))}
        </InputOTPGroup>
      </InputOTP>
    </div>)
}
```

### RightToLeftForm

```tsx
{
    render: function Render(args) {
        const id = useId(), errorId = useId(), descriptionId = useId();
        const [value, setValue] = useState(""), [isInvalid, setInvalid] = useState(false), [result, setResult] = useState("Not verified");
        const inputRef = useRef<HTMLInputElement>(null);
        return (<form className="flex flex-col items-start gap-4" aria-label="Verify login" onSubmit={(event) => {
                event.preventDefault();
                const code = otpFormSchema.safeParse(new FormData(event.currentTarget).get("code"));
                setInvalid(!code.success);
                if (code.success) {
                    setResult(`Verified ${code.data}`);
                }
                else {
                    inputRef.current?.focus();
                }
            }} onReset={() => {
                setValue("");
                setInvalid(false);
            }}>
        <Card className="w-80 max-w-full">
          <CardHeader>
            <CardTitle>Verify your login</CardTitle>
            <CardDescription>Enter the code sent to m@example.com.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={id}>Login code</FieldLabel>
                <InputOTP {...args} ref={inputRef} id={id} name="code" aria-label={undefined} value={value} onChange={(next) => {
                setValue(next);
                setInvalid(false);
            }} required aria-invalid={isInvalid || undefined} aria-errormessage={isInvalid ? errorId : undefined} aria-describedby={descriptionId} onInvalid={() => setInvalid(true)}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0}/>
                    <InputOTPSlot index={1}/>
                    <InputOTPSlot index={2}/>
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3}/>
                    <InputOTPSlot index={4}/>
                    <InputOTPSlot index={5}/>
                  </InputOTPGroup>
                </InputOTP>
                <FieldDescription id={descriptionId}>Use the six-digit verification code.</FieldDescription>
                {isInvalid && <FieldError id={errorId}>Enter all six digits.</FieldError>}
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button type="submit">
              <CheckIcon data-icon="inline-start"/>
              Verify code
            </Button>
            <Button type="reset" variant="outline">
              <Undo2Icon data-icon="inline-start"/>
              Reset
            </Button>
            <Button type="button" variant="ghost" onClick={() => {
                setValue("");
                setInvalid(false);
                setResult("Code resent");
            }}>
              <RotateCcwIcon data-icon="inline-start"/>
              Resend code
            </Button>
          </CardFooter>
        </Card>
        <output aria-label="Verification result">{result}</output>
      </form>);
    },
    decorators: RightToLeftFourDigits.decorators
}
```

### ReadOnly

```tsx
{
    args: { readOnly: true, value: "123456" }
}
```

### RightToLeftReadOnly

```tsx
{
    args: { readOnly: true, value: "123456" },
    decorators: RightToLeftFourDigits.decorators
}
```
