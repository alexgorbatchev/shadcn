# Bubble

Story: @alexgorbatchev/shadcn/components/messaging/Bubble
Source: src/components/stories/messaging/Bubble.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/messaging/Bubble.stories.tsx)

## Public imports

```tsx
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions, Button, IconText, Collapsible, CollapsibleContent, CollapsibleTrigger, Tooltip, TooltipContent, TooltipTrigger, Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { EyeIcon, RotateCwIcon, ThumbsUpIcon } from "lucide-react";
import type { ReactElement } from "react";
import { useState } from "react";
```

## React example

```tsx
import {
  Tooltip,
  Bubble,
  BubbleContent,
  TooltipTrigger,
  TooltipContent,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="w-80 p-4">
      <Tooltip>
        <Bubble role="article" aria-label="Conversation reply" variant="muted">
          <BubbleContent
            aria-label="Review sent. Read by Alex at 10:42"
            render={<TooltipTrigger render={<button type="button" />} />}
          >
            Review sent
          </BubbleContent>
        </Bubble>
        <TooltipContent>Read by Alex at 10:42</TooltipContent>
      </Tooltip>
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  align?: "start" | "end";
  density?: Density;
  fullWidth?: boolean | null;
  maxWidth?: "default" | "full" | null;
  // Point the bubble at its sender with a tail on its lower corner, on the side it is aligned to. Give it to the last
  // bubble of a run. An `outline` or `ghost` bubble has no fill to draw it with, so it gets none.
  tail?: boolean;
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "muted" | "tinted" | null;
}
```

## Default component

```tsx
Bubble
```

## Story controls

```tsx
{
    variant: {
        control: "select",
        options: ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"],
    },
    align: { control: "select", options: ["start", "end"] },
    fullWidth: { control: "boolean" },
    tail: { control: "boolean" },
}
```

## Default args

```tsx
{ role: "article", "aria-label": "Conversation reply" }
```

## Default render

```tsx
(args) => (<div className="flex w-80 flex-col">
      <Bubble {...args}>
        <BubbleContent>
          The request could not be completed. Review the logs and retry after resolving the reported error.
        </BubbleContent>
      </Bubble>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ReadReceipt

```tsx
{
    args: { onClick: fn() },
    render: (args) => (<div className="w-80 p-4">
      <Tooltip>
        <Bubble {...args} variant="muted">
          <BubbleContent aria-label="Review sent. Read by Alex at 10:42" render={<TooltipTrigger render={<button type="button"/>}/>}>
            Review sent
          </BubbleContent>
        </Bubble>
        <TooltipContent>Read by Alex at 10:42</TooltipContent>
      </Tooltip>
    </div>)
}
```

### ErrorDetails

```tsx
{
    render: () => (<div className="w-80 p-4">
      <Popover>
        <Bubble variant="destructive">
          <BubbleContent render={<PopoverTrigger render={<button type="button"/>}/>}>
            Message delivery failed
          </BubbleContent>
        </Bubble>
        <PopoverContent>
          <PopoverTitle>Delivery details</PopoverTitle>
          <PopoverDescription>The recipient is offline. Retry when the connection returns.</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>)
}
```

### Default

```tsx
{}
```

### Secondary

```tsx
{
    args: { variant: "secondary" }
}
```

### Muted

```tsx
{
    args: { variant: "muted" }
}
```

### Tinted

```tsx
{
    args: { variant: "tinted" }
}
```

### Outline

```tsx
{
    args: { variant: "outline" }
}
```

### Destructive

```tsx
{
    args: { variant: "destructive" }
}
```

### FullWidth

```tsx
{
    args: { variant: "muted", fullWidth: true },
    render: (args) => (<div className="flex w-80 flex-col">
      <Bubble {...args}>
        <BubbleContent>Short reply</BubbleContent>
      </Bubble>
    </div>)
}
```

### Ghost

```tsx
{
    args: { variant: "ghost" }
}
```

### Group

```tsx
{
    render: () => (<div className="w-80">
      <BubbleGroup role="region" aria-label="Sender replies">
        <Bubble>
          <BubbleContent>First reply</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>Second reply</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </div>)
}
```

### RTL

```tsx
{
    render: () => (<div dir="rtl" className="flex w-80 flex-col">
      <Bubble align="end" role="article" aria-label="RTL reply">
        <BubbleContent>رسالة قصيرة</BubbleContent>
      </Bubble>
    </div>)
}
```

### Link

```tsx
{
    args: { variant: "outline" },
    render: (args) => (<Bubble {...args}>
      <BubbleContent render={<a href="#bubble-details"/>}>Read the report</BubbleContent>
    </Bubble>)
}
```

### Action

```tsx
{
    render: () => (<Bubble variant="tinted">
      <BubbleContent onClick={bubbleAction} ref={contentRef} render={<button type="button" onClick={renderedAction}/>}>
        <IconText startEnhancer={<RotateCwIcon aria-hidden="true"/>}>Retry request</IconText>
      </BubbleContent>
    </Bubble>)
}
```

### Reactions

```tsx
{
    render: () => (<div className="py-8">
      <ReactionExample />
    </div>)
}
```

### DecorativeReactions

```tsx
{
    render: () => (<div className="py-8">
      <Bubble>
        <BubbleContent>Thanks for reviewing.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: thumbs up and rocket">
          <span>👍</span>
          <span>🚀</span>
        </BubbleReactions>
      </Bubble>
    </div>)
}
```

### RTLReactions

```tsx
{
    render: () => (<div dir="rtl" className="flex w-80 flex-col py-8">
      <Bubble role="article" aria-label="RTL conversation">
        <BubbleContent>هذه رسالة للمراجعة</BubbleContent>
        <BubbleReactions align="start" role="img" aria-label="Reaction: thumbs up">
          👍
        </BubbleReactions>
      </Bubble>
    </div>)
}
```

### RenderCallback

```tsx
{
    render: () => (<Bubble variant="outline">
      <BubbleContent render={(props, state) => <a {...props} href="#callback-details" aria-label={`Open ${state.slot}`}/>}>
        Read details
      </BubbleContent>
    </Bubble>)
}
```

### CollapsibleReply

```tsx
{
    render: () => (<Bubble variant="muted">
      <BubbleContent>
        <Collapsible>
          <p>The review found two focus states to update.</p>
          <CollapsibleTrigger render={<Button variant="link"/>}>
            <EyeIcon data-icon="inline-start"/>
            Read details
          </CollapsibleTrigger>
          <CollapsibleContent>The menu needs separate hover and keyboard focus styling.</CollapsibleContent>
        </Collapsible>
      </BubbleContent>
    </Bubble>)
}
```

### SpacedReactions

```tsx
{
    render: () => (<BubbleGroup className="gap-8">
      <Bubble>
        <BubbleContent>The review is ready.</BubbleContent>
        <BubbleReactions>
          <Button size="xs" variant="secondary">
            <ThumbsUpIcon data-icon="inline-start"/>
            Like review
          </Button>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>Next reply</BubbleContent>
      </Bubble>
    </BubbleGroup>)
}
```

### Typeset

```tsx
{
    args: { variant: "ghost" },
    render: (args) => (<div className="w-full max-w-2xl">
      <Bubble {...args} className="w-full">
        <BubbleContent className="w-full">
          <TypesetDocumentExample />
        </BubbleContent>
      </Bubble>
    </div>)
}
```

### TypesetRtl

```tsx
{
    args: { variant: "ghost" },
    render: (args) => (<div dir="rtl" lang="ar" className="w-full max-w-2xl">
      <Bubble {...args} className="w-full">
        <BubbleContent className="w-full">
          <article className="typeset" aria-label="مراجعة التغييرات">
            <h1>مراجعة التغييرات</h1>
            <p>تؤكد الفحوص أن الوثائق جاهزة للنشر.</p>
            <h2>النتائج</h2>
            <p>
              راجع <a href="#rtl-review-notes">ملاحظات التنفيذ</a> قبل المتابعة.
            </p>
            <h3>التفاصيل</h3>
            <p>
              <strong>حافظ على بنية المستند.</strong> يُبرز <mark>النص المحدد</mark> الملاحظات المهمة، ويعرض{" "}
              <bdi lang="en" dir="ltr">
                HTML report
              </bdi>{" "}
              النتائج. استخدم عينة من{" "}
              <bdi dir="ltr">
                H<sub>2</sub>O
              </bdi>{" "}
              للتحقق من تنسيق الصيغ.
            </p>
            <h4>خطوات التحقق</h4>
            <ol>
              <li>افتح التقرير.</li>
              <li>قارن النتيجة بالنسخة السابقة.</li>
              <li>سجّل النتيجة النهائية.</li>
            </ol>
            <ul className="contains-task-list">
              <li className="task-list-item">
                <input type="checkbox" aria-label="اكتملت المراجعة" defaultChecked/>
                اكتملت المراجعة
              </li>
            </ul>
            <h5>نتيجة الفحص</h5>
            <blockquote>
              <p>حافظت النسخة الجديدة على ترتيب الفقرات.</p>
            </blockquote>
            <p>
              شغّل <code dir="ltr">bun run build</code>، ثم اضغط{" "}
              <bdi lang="en" dir="ltr">
                <kbd>Ctrl</kbd> + <kbd>Enter</kbd>
              </bdi>
              .
            </p>
            <pre dir="ltr" aria-label="مثال برمجي">
              <code>{'const result = "verified";\nconsole.log(result);'}</code>
            </pre>
            <details>
              <summary>إظهار ملاحظات التنفيذ</summary>
              <p id="rtl-review-notes">تفتح الملاحظات بلوحة المفاتيح أيضاً.</p>
            </details>
            <figure>
              <img src={fixture_avatarImage} alt="صورة توضيحية للمراجع" width="64" height="64"/>
              <figcaption>صورة المراجع</figcaption>
            </figure>
            <table>
              <caption>الفحوص المكتملة</caption>
              <thead>
                <tr>
                  <th scope="col">الفحص</th>
                  <th scope="col">النتيجة</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">المصدر</th>
                  <td>
                    <bdi dir="ltr">2 / 3</bdi>
                  </td>
                </tr>
              </tbody>
            </table>
          </article>
        </BubbleContent>
      </Bubble>
    </div>)
}
```

### TypesetRhythm

```tsx
{
    render: () => <TypesetRhythmExample />
}
```

### TypesetOptOut

```tsx
{
    render: () => (<div>
      <section aria-label="Unstyled reference">
        <h2>Reference heading</h2>
        <p>Reference paragraph</p>
      </section>
      <article className="typeset" aria-label="Opt-out document">
        <h2>Styled heading</h2>
        <div className="not-typeset">
          <h2>Class opt-out heading</h2>
          <div className="typeset [--typeset-size:2em] [--typeset-leading:2]">
            <h2>Nested class heading</h2>
            <p>Nested class paragraph</p>
          </div>
        </div>
        <div data-not-typeset>
          <h2>Attribute opt-out heading</h2>
          <div className="typeset [--typeset-size:2em] [--typeset-leading:2]">
            <h2>Nested attribute heading</h2>
            <p>Nested attribute paragraph</p>
          </div>
        </div>
      </article>
    </div>)
}
```

### TypesetTables

```tsx
{
    render: () => (<article className="typeset w-72 max-w-full" aria-label="Responsive findings">
      <table aria-label="Wrapped findings">
        <caption>Readable findings</caption>
        <thead>
          <tr>
            <th scope="col">Description</th>
            <th scope="col" className="w-px ps-2 pe-0">
              Result
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A normal sentence wraps within the document width.</td>
            <td className="ps-2 pe-0 whitespace-nowrap">Verified</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-3">
        <ScrollableExample label="Wide findings" hint="Scroll sideways for more columns" viewportClassName="typeset-scroll mt-0 scroll-px-0.5">
          <table aria-label="Scrollable findings">
            <thead>
              <tr>
                <th scope="col" className="min-w-[100cqi]">
                  Detailed description of the observed behavior
                </th>
                <th scope="col" className="min-w-[100cqi]">
                  Additional verification and supporting notes
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>The earlier columns remain available when scrolling horizontally.</td>
                <td>
                  <a href="#final-findings" onFocus={(event) => {
            // Keep the column heading in view along with the focused link.
            if (event.currentTarget.matches(":focus-visible")) {
                event.currentTarget.closest("td")?.scrollIntoView({
                    block: "nearest",
                    inline: "center",
                    behavior: "instant",
                });
            }
        }}>
                    Open final findings
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </ScrollableExample>
      </div>
      <p id="final-findings">Final findings are available.</p>
    </article>)
}
```

### TypesetStreaming

```tsx
{
    render: () => <TypesetStreamingExample />
}
```

### Tail

```tsx
{
    render: () => (<BubbleGroup className="w-80 px-3">
      <Bubble variant="muted" tail data-testid="theirs">
        <BubbleContent>Are you coming tonight?</BubbleContent>
      </Bubble>
      <Bubble align="end" data-testid="first">
        <BubbleContent>Yes!</BubbleContent>
      </Bubble>
      <Bubble align="end" tail data-testid="mine">
        <BubbleContent>Leaving in ten minutes.</BubbleContent>
      </Bubble>
    </BubbleGroup>)
}
```
