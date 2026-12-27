# OptionCardGroup

Story: @alexgorbatchev/shadcn/components/forms/OptionCardGroup
Source: src/components/stories/forms/OptionCardGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/OptionCardGroup.stories.tsx)

## Public imports

```tsx
import { OptionCard, OptionCardGroup, OptionCheckboxCard, OptionCheckboxGroup, FieldError, FieldLegend, FieldSet, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { SaveIcon, RotateCcwIcon } from "lucide-react";
import { useId, useState } from "react";
import type { ComponentProps, ReactElement } from "react";
```

## React example

```tsx
import { OptionCardGroup, OptionCard } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <OptionCardGroup aria-label="Deployment strategy">
      <OptionCard value="rolling" label="Rolling update" />
      <OptionCard
        value="blue-green"
        label="Blue-green"
        description="Needs twice the capacity."
        disabled
      />
      <OptionCard value="recreate" label="Recreate" />
    </OptionCardGroup>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  layout?: OptionCardGroupLayout;
}
```

## Default component

```tsx
OptionCardGroup
```

## Default args

```tsx
{ onValueChange: fn() }
```

## Default render

```tsx
(args) => (<FieldSet className="max-w-xl">
      <FieldLegend>Deployment strategy</FieldLegend>
      <OptionCardGroup aria-label="Deployment strategy" {...args}>
        <StrategyOptions disabled={args.disabled}/>
      </OptionCardGroup>
    </FieldSet>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### RecommendedNotChosen

```tsx
{}
```

### RecommendedOption

```tsx
{
    args: { defaultValue: "blue-green" }
}
```

### KeyboardSelection

```tsx
{}
```

### Disabled

```tsx
{
    args: { disabled: true, defaultValue: "rolling" }
}
```

### DisabledOption

```tsx
{
    render: (args) => (<OptionCardGroup aria-label="Deployment strategy" {...args}>
      <OptionCard value="rolling" label="Rolling update"/>
      <OptionCard value="blue-green" label="Blue-green" description="Needs twice the capacity." disabled/>
      <OptionCard value="recreate" label="Recreate"/>
    </OptionCardGroup>)
}
```

### ReadOnly

```tsx
{
    args: { readOnly: true, defaultValue: "recreate" }
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState("rolling");
        return (<FieldSet className="max-w-xl">
        <FieldLegend>Deployment strategy</FieldLegend>
        <OptionCardGroup {...args} aria-label="Deployment strategy" value={value} onValueChange={setValue}>
          <StrategyOptions />
        </OptionCardGroup>
        <output aria-label="Chosen strategy">{value}</output>
      </FieldSet>);
    }
}
```

### CustomMarkers

```tsx
{
    render: (args) => (<OptionCardGroup aria-label="Release window" {...args}>
      <OptionCard value="tonight" marker="1" label="Tonight" description="Fewest users online."/>
      <OptionCard value="weekend" marker="2" label="This weekend" description="More time to watch it."/>
    </OptionCardGroup>)
}
```

### RequiredForm

```tsx
{
    args: { required: true, name: "strategy" },
    render: function Render(args) {
        const [result, setResult] = useState("");
        const [value, setValue] = useState<string | null>(null);
        return (<form aria-label="Strategy form" onReset={() => {
                setValue(null);
                setResult("");
            }} onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <FieldSet className="max-w-xl">
          <FieldLegend>Deployment strategy</FieldLegend>
          <OptionCardGroup {...args} aria-label="Deployment strategy" value={value} onValueChange={setValue}>
            <StrategyOptions />
          </OptionCardGroup>
          <div className="flex flex-wrap gap-2">
            <Button type="submit">
              <SaveIcon aria-hidden="true" data-icon="inline-start"/>
              Save strategy
            </Button>
            <Button type="reset" variant="outline">
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start"/>
              Reset strategy
            </Button>
          </div>
          <SubmissionResult label="Saved strategy" value={result}/>
        </FieldSet>
      </form>);
    }
}
```

### Invalid

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<FieldSet className="max-w-xl">
        <FieldLegend>Deployment strategy</FieldLegend>
        <OptionCardGroup {...args} aria-label="Deployment strategy" aria-invalid>
          <OptionCard value="rolling" label="Rolling update" aria-invalid aria-errormessage={`${id}-error`}/>
          <OptionCard value="blue-green" label="Blue-green" recommended aria-invalid aria-errormessage={`${id}-error`}/>
        </OptionCardGroup>
        <FieldError id={`${id}-error`}>Choose a deployment strategy.</FieldError>
      </FieldSet>);
    }
}
```

### NativeStateCallbacks

```tsx
{
    args: { disabled: false, className: (state) => (state.disabled ? "gap-2" : "gap-6") },
    render: (args) => (<OptionCardGroup aria-label="Deployment strategy" {...args}>
      <OptionCard value="rolling" label="Rolling update" className={(state) => (state.checked ? "min-h-24" : "min-h-16")}/>
      <OptionCard value="recreate" label="Recreate"/>
    </OptionCardGroup>)
}
```

### NarrowWidth

```tsx
{
    args: { defaultValue: "blue-green" },
    render: (args) => (<div className="w-72">
      <OptionCardGroup aria-label="Deployment strategy" {...args}>
        <StrategyOptions />
        <OptionCard value="canary-with-a-very-long-unbroken-identifier" label="Canary-release-to-one-percent-of-traffic-first" description="A long label wraps inside its card instead of widening the group."/>
      </OptionCardGroup>
    </div>)
}
```

### RowLayout

```tsx
{
    render: (args) => (<div className="flex flex-col gap-6">
      <div className="w-full max-w-[56rem]" data-testid="wide">
        <OptionCardGroup aria-label="Hero direction" layout="row" {...args}>
          <HeroOption value="quiet" label="Quiet"/>
          <HeroOption value="bold" label="Bold"/>
          <HeroOption value="playful" label="Playful"/>
        </OptionCardGroup>
      </div>
      <div className="w-full max-w-72" data-testid="narrow">
        <OptionCheckboxGroup aria-label="Hero directions" layout="row">
          <OptionCheckboxCard value="quiet" label="Quiet narrow"/>
          <OptionCheckboxCard value="bold" label="Bold narrow"/>
        </OptionCheckboxGroup>
      </div>
    </div>)
}
```

### RowLayoutWithFullSpanOption

```tsx
{
    render: (args) => (<div className="flex flex-col gap-6">
      <div className="w-full max-w-[56rem]" data-testid="radio-row">
        <OptionCardGroup aria-label="Hero direction" layout="row" {...args}>
          <OptionCard value="quiet" label="Quiet" description="Short description." image={<img src={fixture_attachmentImage} alt="Quiet" className="block h-auto w-full"/>}/>
          <OptionCard value="bold" label="Bold" description="A noticeably longer trade-off description that wraps onto multiple lines so sibling row cards must stretch to match its height." image={<img src={fixture_attachmentImage} alt="Bold" className="block h-auto w-full"/>}/>
          <OptionCard value="playful" label="Playful" description="Medium copy." image={<img src={fixture_attachmentImage} alt="Playful" className="block h-auto w-full"/>}/>
          <OptionCard value="other" label="Something else" span="full"/>
        </OptionCardGroup>
      </div>
      <div className="w-full max-w-[56rem]" data-testid="checkbox-row">
        <OptionCheckboxGroup aria-label="Extra directions" layout="row">
          <OptionCheckboxCard value="a" label="Alpha" description="Short."/>
          <OptionCheckboxCard value="b" label="Beta" description="Multiple lines of description text that make this card taller than its sibling."/>
          <OptionCheckboxCard value="other" label="Other direction" span="full"/>
        </OptionCheckboxGroup>
      </div>
    </div>)
}
```

### FoldedDescription

```tsx
{
    render: (args) => (<div className="w-96">
      <OptionCardGroup aria-label="Deployment strategy" {...args}>
        <OptionCard value="blue-green" label="Blue-green" description={LONG_TRADE_OFF} descriptionLines={3}/>
        <OptionCard value="recreate" label="Recreate" description="Stops everything first." descriptionLines={3}/>
      </OptionCardGroup>
    </div>)
}
```

### RecommendedWithReasonAndImage

```tsx
{
    render: (args) => (<div className="w-full max-w-96">
      <OptionCardGroup aria-label="Hero layout" {...args}>
        <OptionCard value="split" label="Split hero" image={<img src={fixture_attachmentImage} alt="Split hero layout" className="block w-full"/>} description="Text on the left, product shot on the right." recommended reason="It keeps the call to action above the fold at every width."/>
        <OptionCard value="full" label="Full-bleed hero" description="One large image behind the headline."/>
      </OptionCardGroup>
    </div>)
}
```

### MultipleChoice

```tsx
{
    render: () => {
        function Example(): ReactElement {
            const [value, setValue] = useState<string[]>([]);
            return (<div className="w-96 flex flex-col gap-4">
          <OptionCheckboxGroup aria-label="Projects" value={value} onValueChange={setValue}>
            <OptionCheckboxCard value="web" label="Web" description="The customer site."/>
            <OptionCheckboxCard value="api" label="API" description="Public endpoints." recommended/>
            <OptionCheckboxCard value="docs" label="Docs"/>
          </OptionCheckboxGroup>
          <output aria-label="Chosen projects">{value.join(",")}</output>
        </div>);
        }
        return <Example />;
    }
}
```

### MixedChoiceAlignment

```tsx
{
    render: () => (<div className="flex w-96 flex-col gap-4">
      <OptionCardGroup aria-label="Strategy">
        <OptionCard value="rolling" label="Rolling update" description="One instance at a time."/>
        <OptionCard value="blue-green" label="Blue-green" description="Switch traffic at once." recommended/>
      </OptionCardGroup>
      <OptionCheckboxGroup aria-label="Teams">
        <OptionCheckboxCard value="support" label="Support" description="Answers customers."/>
        <OptionCheckboxCard value="finance" label="Finance"/>
      </OptionCheckboxGroup>
    </div>)
}
```

### CompactProseDescription

```tsx
{
    render: (args) => (<div className="w-96">
      <OptionCardGroup aria-label="Rollout" {...args}>
        <OptionCard value="blue-green" label="Blue-green" description={<span className="typeset typeset-compact block" data-testid="compact">
              <p>Starts a full copy and switches traffic at once.</p>
              <p>Rollback is instant.</p>
            </span>}/>
        <OptionCard value="recreate" label="Recreate" description={<span className="typeset block" data-testid="regular">
              <p>Stops everything, then starts the new release.</p>
              <p>Simple, with downtime.</p>
            </span>}/>
      </OptionCardGroup>
    </div>)
}
```

### FoldedProse

```tsx
{
    render: (args) => (<div className="w-80">
      <OptionCardGroup aria-label="Rollout" {...args}>
        <OptionCard value="blue-green" label="Blue-green" descriptionLines={3} description={<span className="typeset typeset-compact block" data-testid="prose">
              <p>{LONG_TRADE_OFF}</p>
            </span>} recommended reason={<span className="typeset typeset-compact block">
              <p>Payment retries are where a slow rollback costs the most.</p>
            </span>}/>
      </OptionCardGroup>
    </div>)
}
```
