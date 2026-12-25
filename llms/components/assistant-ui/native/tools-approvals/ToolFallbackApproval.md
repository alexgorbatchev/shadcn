# ToolFallbackApproval

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/tools-approvals/ToolFallbackApproval
Source: src/components/stories/assistant-ui/native/tools-approvals/ToolFallbackApproval.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/tools-approvals/ToolFallbackApproval.stories.tsx)

## Public imports

```tsx
import { ToolFallbackApproval } from "@alexgorbatchev/shadcn/assistant-ui/native/tool-fallback-root";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  approval?: ToolCallMessagePart["approval"];
  interrupt?: { type: "human"; payload: unknown; };
}
```

## Default component

```tsx
ToolFallbackApproval
```

## Default render

```tsx
(args) => <ApprovalFixture approval={args.approval ?? { id: "decision", prompt: "Run deployment?" }}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### AllowDecision

```tsx
{}
```

### DenyWithNote

```tsx
{
    args: { approval: { id: "deny-note", prompt: "Run deployment?", allowFreeform: true } }
}
```

### ConfirmPersistentPermission

```tsx
{
    args: {
        approval: {
            id: "persistent",
            prompt: "Allow repository writes?",
            options: [
                {
                    id: "always",
                    kind: "allow-always",
                    confirm: { title: "Save repository permission?", description: "Applies to future writes" },
                    grants: ["repository:write"],
                },
                { id: "never", kind: "reject-always" },
            ],
        },
    }
}
```

### CustomChoice

```tsx
{
    args: {
        approval: {
            id: "choice",
            prompt: "Choose target",
            display: "select",
            options: [{ id: "staging", kind: "_target", label: "Staging" }],
        },
    }
}
```

### TextAnswer

```tsx
{
    args: { approval: { id: "text", prompt: "What should change?", display: "text", dismissible: true } }
}
```

### DismissQuestion

```tsx
{
    args: { approval: { id: "dismiss", prompt: "Choose target", display: "select", dismissible: true } }
}
```

### FailedResponseRetry

```tsx
{
    render: () => <ApprovalFixture approval={{ id: "retry", prompt: "Run deployment?" }} shouldRejectFirst/>
}
```

### MultipleQuestions

```tsx
{
    args: {
        approval: {
            id: "questions",
            prompt: "Configure deployment",
            display: "questions",
            dismissible: true,
            questions: [
                {
                    id: "targets",
                    header: "Targets",
                    prompt: "Select regions",
                    multiple: true,
                    allowFreeform: true,
                    options: [
                        { id: "eu", label: "Europe", description: "European region" },
                        { id: "us", label: "America", description: "American region" },
                    ],
                },
                { id: "reason", prompt: "Why deploy?" },
            ],
        },
    }
}
```

### SingleQuestionChoice

```tsx
{
    args: {
        approval: {
            id: "single",
            display: "questions",
            questions: [
                {
                    id: "target",
                    prompt: "Target",
                    options: [
                        { id: "a", label: "Alpha" },
                        { id: "b", label: "Beta" },
                    ],
                },
            ],
        },
    }
}
```

### CancelledReceipt

```tsx
{
    args: { approval: { id: "cancelled", prompt: "Run deployment?", resolution: "cancelled" } }
}
```

### ExpiredReceipt

```tsx
{
    args: { approval: { id: "expired", resolution: "expired" } }
}
```

### AutomaticReceipt

```tsx
{
    args: {
        approval: {
            id: "automatic",
            approved: true,
            isAutomatic: true,
            optionId: "removed-rule",
            reason: "Trusted repository",
            text: "Trusted repository",
        },
    }
}
```

### DeclaredDenial

```tsx
{
    args: { approval: { id: "declared-denial", options: [{ id: "never", kind: "reject-always" }] } }
}
```

### DefaultDenialWithCustomOption

```tsx
{
    args: { approval: { id: "fallback-denial", options: [{ id: "custom-action", kind: "_action" }] } }
}
```

### SimpleConfirmation

```tsx
{
    args: {
        approval: {
            id: "confirmation",
            options: [{ id: "once", kind: "allow-once", confirm: true, description: "Executes once" }],
        },
    }
}
```

### DismissQuestionsWithoutSubmittingDraft

```tsx
{
    args: {
        approval: {
            id: "dismiss-questions",
            display: "questions",
            dismissible: true,
            questions: [{ id: "draft", prompt: "Why deploy?" }],
        },
    }
}
```

### DismissTextWithoutSubmittingDraft

```tsx
{
    args: { approval: { id: "dismiss-text", display: "text", prompt: "Why deploy?", dismissible: true } }
}
```

### EmptyQuestionList

```tsx
{
    args: { approval: { id: "empty-questions", display: "questions", questions: [] } }
}
```

### LegacyAllow

```tsx
{
    args: { status: { type: "requires-action", reason: "tool-calls" }, addResult: fn() },
    render: (args) => <ApprovalSurfaceFixture {...args}/>
}
```

### LegacyDeny

```tsx
{
    args: { status: { type: "requires-action", reason: "tool-calls" }, addResult: fn() },
    render: (args) => <ApprovalSurfaceFixture {...args}/>
}
```

### ResumeInterrupt

```tsx
{
    args: {
        status: { type: "requires-action", reason: "interrupt" },
        interrupt: { type: "human", payload: "Confirm" },
        resume: fn(),
    },
    render: (args) => <ApprovalSurfaceFixture {...args}/>
}
```

### MissingInterrupt

```tsx
{
    args: { status: { type: "requires-action", reason: "interrupt" } },
    render: (args) => <ApprovalSurfaceFixture {...args}/>
}
```

### ReadonlyRequest

```tsx
{
    args: {
        approval: { id: "readonly", prompt: "Awaiting another reviewer" },
        status: { type: "requires-action", reason: "tool-calls" },
    },
    render: (args) => <ReadonlyApprovalFixture {...args}/>
}
```

### ReadonlyWithoutPrompt

```tsx
{
    args: { ...ReadonlyRequest.args, approval: { id: "readonly-empty" } },
    render: (args) => <ReadonlyApprovalFixture {...args}/>
}
```

### MissingQuestionList

```tsx
{
    args: { approval: { id: "missing-list", display: "questions" } }
}
```

### BlankTextAnswer

```tsx
{
    args: { approval: { id: "blank", display: "text" } }
}
```

### HistoricalAnswers

```tsx
{
    args: {
        approval: {
            id: "history",
            approved: true,
            display: "questions",
            questions: [
                { id: "choice", prompt: "Target", options: [{ id: "old", label: "Old choice" }] },
                { id: "unanswered", prompt: "Skipped" },
            ],
            answers: { choice: { optionIds: ["deleted-choice"] } },
        },
    }
}
```

### RequestLifecycle

```tsx
{
    render: () => <ApprovalLifecycleFixture />
}
```
