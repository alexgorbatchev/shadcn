# EveAskQuestion

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/EveAskQuestion
Source: src/components/stories/assistant-ui/elements/states-settings/EveAskQuestion.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/states-settings/EveAskQuestion.stories.tsx)

## Public imports

```tsx
import { EveAskQuestion } from "@alexgorbatchev/shadcn/assistant-ui/eve-ask-question";
```

## Default component

```tsx
EveAskQuestion
```

## Default args

```tsx
{
    type: "tool-call",
    toolCallId: "question-1",
    toolName: "ask_question",
    args: { question: "Which environment?" },
    argsText: "{}",
    status: { type: "complete" },
    addResult: fn(),
    resume: fn(),
    respondToApproval: fn(async () => { }),
    result: { status: "answered", answer: "Staging" },
}
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture>
      <EveAskQuestion {...args}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Answered

```tsx
{}
```

### Skipped

```tsx
{
    args: { result: { interrupted: true } }
}
```

### Unavailable

```tsx
{
    args: { result: { status: "unavailable" } }
}
```

### Error

```tsx
{
    args: { result: { error: "Connection lost" }, isError: true }
}
```

### UnknownResult

```tsx
{
    args: { result: { reason: "Custom response" } }
}
```

### Pending

```tsx
{
    args: { result: undefined, status: { type: "running" } }
}
```

### Approval

```tsx
{
    args: {
        result: undefined,
        status: { type: "requires-action", reason: "tool-calls" },
        approval: {
            id: "approval-1",
            prompt: "Which environment?",
            display: "select",
            options: [{ id: "staging", label: "Staging", kind: "allow-once" }],
        },
    }
}
```

### AnsweredReceipt

```tsx
{
    args: { approval: { id: "answered-question", approved: true } }
}
```

### NativeReceiptText

```tsx
{
    args: { approval: { id: "native-answer", approved: true, text: "User supplied answer" } }
}
```

### DeniedErrorReceipt

```tsx
{
    args: { approval: { id: "denied-question", approved: false }, isError: true, result: { error: "Permission denied" } }
}
```

### ExecutionErrorAfterApproval

```tsx
{
    args: { approval: { id: "failed-question", approved: true }, isError: true, result: { error: "Connection lost" } }
}
```

### UnsettledResult

```tsx
{
    args: { approval: { id: "pending-native-receipt", prompt: "Native prompt" } }
}
```

### Cancelled

```tsx
{
    args: { result: undefined, approval: { id: "cancelled-question", resolution: "cancelled" } }
}
```

### NoPrompt

```tsx
{
    args: { args: {} }
}
```
