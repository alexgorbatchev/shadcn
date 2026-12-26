# Questionnaire

Story: @alexgorbatchev/shadcn/components/forms/Questionnaire
Source: src/components/stories/forms/Questionnaire.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/Questionnaire.stories.tsx)

## Public imports

```tsx
import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSkip, QuestionnaireSubmit, QuestionnaireTitle } from "@alexgorbatchev/shadcn/questionnaire";
import { Button, DensityProvider, Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, cn } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { RotateCcwIcon, SettingsIcon, XIcon } from "lucide-react";
import type { ComponentProps, ReactElement } from "react";
import { useId, useMemo, useState } from "react";
import { z } from "zod";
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
Questionnaire
```

## Default args

```tsx
{ onItemChange: fn(), onSubmit: fn((event) => event.preventDefault()) }
```

## Default render

```tsx
(args) => <Survey {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### MultiStep

```tsx
{}
```

### RequiredValidation

```tsx
{}
```

### FreeformAnswer

```tsx
{}
```

### LetterShortcuts

```tsx
{
    args: { shortcuts: "letters" }
}
```

### NumberShortcuts

```tsx
{
    args: { shortcuts: "numbers" }
}
```

### NativeChoiceKeyboard

```tsx
{}
```

### ItemArrowNavigation

```tsx
{}
```

### SkippedStatus

```tsx
{
    args: { defaultItem: "optional" },
    render: (args) => (<Questionnaire {...args}>
      <QuestionnaireItem name="optional" onStatusChange={fn()}>
        <QuestionnaireTitle>Optional preference</QuestionnaireTitle>
        <QuestionnaireChoice value="saved" defaultChecked>
          Saved preference
        </QuestionnaireChoice>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="last">
        <QuestionnaireTitle>Last question</QuestionnaireTitle>
        <QuestionnaireInput aria-label="Final answer"/>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>)
}
```

### ValidateAllItems

```tsx
{
    args: { defaultItem: "schedule" }
}
```

### ResumeAndReset

```tsx
{
    render: (args) => <ResumedSurvey {...args}/>
}
```

### ControlledAndDisabledItems

```tsx
{
    render: (args) => <ControlledSurvey {...args}/>
}
```

### ComfortableDensity

```tsx
{
    render: (args) => (<DensityProvider density="comfortable">
      <Survey {...args}/>
    </DensityProvider>)
}
```

### CompactDensity

```tsx
{
    render: (args) => (<DensityProvider density="compact">
      <Survey {...args}/>
    </DensityProvider>)
}
```

### ChoiceIndicators

```tsx
{}
```

### ExternalValidation

```tsx
{
    render: (args) => <ExternalValidationSurvey {...args}/>
}
```

### NativeRenderAndRefs

```tsx
{
    args: { ref: fn() },
    render: (args) => (<Questionnaire {...args} shortcuts="letters" items={[{ name: "tool", required: true, choices: [{ value: "disabled", disabled: true }, { value: "native" }] }]}>
      <QuestionnaireProgress render={(props, state) => (<div {...props}>
            {state.current} enabled step of {state.total}
          </div>)}/>
      <QuestionnaireItem name="tool" required aria-labelledby="custom-question-title">
        <QuestionnaireTitle id="custom-question-title" render={<h2 />}>
          Choose a tool
        </QuestionnaireTitle>
        <QuestionnaireDescription render={<span />}>
          Disabled tools are omitted from shortcuts.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="disabled" disabled>
            Unavailable tool
          </QuestionnaireChoice>
          <QuestionnaireChoice value="native" render={(props, state) => <label {...props} title={String(state.checked)}/>}>
            Native tool
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireActions>
          <QuestionnaireSubmit render={(props, state) => <button {...props} disabled={state.status !== "answered"}/>}>
            Confirm tool
          </QuestionnaireSubmit>
        </QuestionnaireActions>
      </QuestionnaireItem>
    </Questionnaire>)
}
```

### DialogComposition

```tsx
{
    render: (args) => (<Dialog>
      <DialogTrigger render={<Button />}>
        <SettingsIcon aria-hidden="true" data-icon="inline-start"/>
        Configure project
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Project configuration</DialogTitle>
        <DialogDescription>Complete the survey or cancel.</DialogDescription>
        <Survey {...args}/>
        <DialogClose render={<Button variant="outline" className="justify-self-start"/>}>
          <XIcon aria-hidden="true" data-icon="inline-start"/>
          Cancel configuration
        </DialogClose>
      </DialogContent>
    </Dialog>)
}
```

### ConditionalItems

```tsx
{
    render: (args) => <ConditionalSurvey {...args}/>
}
```

### NavigationState

```tsx
{
    render: (args) => (<Survey {...args} nextAction={<QuestionnaireNext render={(props, state) => <button {...props} disabled={state.status !== "answered"}/>}/>}/>)
}
```

### CustomProgress

```tsx
{
    render: (args) => (<Survey {...args} progress={<QuestionnaireProgress className="w-full" render={(props, state) => (<div {...props}>
              <div aria-hidden="true" className="flex gap-2">
                {Array.from({ length: state.total }, (_, index) => (<span key={index} className={cn("h-1 flex-1", index < state.current ? "bg-primary" : "bg-track")}/>))}
              </div>
              <span>
                Checkpoint {state.current} of {state.total}
              </span>
            </div>)}/>}/>)
}
```

### AnimatedItems

```tsx
{
    render: (args) => (<Survey {...args} itemClassName="min-h-64 data-active:animate-in data-active:fade-in-0 data-active:duration-300 data-active:motion-reduce:animate-none"/>)
}
```

### CardComposition

```tsx
{
    render: (args) => <CardSurvey {...args}/>
}
```

### SchemaValidation

```tsx
{
    render: (args) => <SchemaSurvey {...args}/>
}
```
