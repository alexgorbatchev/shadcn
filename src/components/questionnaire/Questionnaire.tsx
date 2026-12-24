import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import { useAnalyticsInput } from "../../hooks/useAnalyticsInput.js";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import { cn } from "../../utils/cn.js";

import { buttonVariants, type Button } from "../Button.js";
import { Input } from "../Input.js";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, SkipForwardIcon } from "lucide-react";

function Questionnaire({
  analytics,
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Root> & IDensityProps & IAnalyticsProps): ReactElement {
  const trackedOnItemChange = useAnalyticsCallback(
    "Questionnaire",
    analytics,
    { name: "ui.navigate" },
    props.onItemChange,
  );
  const trackedOnSubmit = useAnalyticsCallback("Questionnaire", analytics, { name: "ui.commit" }, props.onSubmit);

  return (
    <QuestionnairePrimitive.Root
      data-density={density}
      data-slot="questionnaire"
      className={cn("flex w-full min-w-0 flex-col gap-field-gap", className)}
      {...props}
      onItemChange={trackedOnItemChange}
      onSubmit={trackedOnSubmit}
    />
  );
}

function QuestionnaireProgress({
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Progress> & IDensityProps): ReactElement {
  return (
    <QuestionnairePrimitive.Progress
      data-density={density}
      data-slot="questionnaire-progress"
      className={cn("min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium text-muted-foreground tabular-nums", className)}
      {...props}
    />
  );
}

function QuestionnaireItem({
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Item> & IDensityProps): ReactElement {
  return (
    <QuestionnairePrimitive.Item
      data-density={density}
      data-slot="questionnaire-item"
      className={cn(
        // One question is a Field: 8px between its parts, so the answers belong to the question and the field gap
        // around it separates it from the progress and the actions. In a Card it takes the card's own spacing.
        "flex min-w-0 flex-col gap-2 border-0 p-0 outline-none has-[>[data-slot=card-header]]:gap-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}

function QuestionnaireTitle({
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Title> & IDensityProps): ReactElement {
  return (
    <QuestionnairePrimitive.Title
      data-density={density}
      data-slot="questionnaire-title"
      className={cn(
        // The question is the fieldset's legend, which takes no part in its flex gap.
        "text-base leading-snug font-medium text-pretty [[data-slot=questionnaire-item]>&]:mb-2 [[data-slot=questionnaire-item]>&:has(+[data-slot=questionnaire-description])]:mb-1",
        className,
      )}
      {...props}
    />
  );
}

function QuestionnaireDescription({
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Description> & IDensityProps): ReactElement {
  return (
    <QuestionnairePrimitive.Description
      data-density={density}
      data-slot="questionnaire-description"
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  );
}

function QuestionnaireChoices({
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Choices> & IDensityProps): ReactElement {
  return (
    <QuestionnairePrimitive.Choices
      data-density={density}
      data-slot="questionnaire-choices"
      className={cn("group/questionnaire-choices grid min-w-0 gap-control-gap", className)}
      {...props}
    />
  );
}

function QuestionnaireChoice({
  analytics,
  children,
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Choice> & IDensityProps & IAnalyticsProps): ReactElement {
  const trackedOnChange = useAnalyticsCallback(
    "QuestionnaireChoice",
    analytics,
    { name: "ui.change-request" },
    props.onChange,
  );

  return (
    <QuestionnairePrimitive.Choice
      data-density={density}
      data-slot="questionnaire-choice"
      className={cn(
        "group/questionnaire-choice relative flex min-h-control cursor-pointer items-start gap-control-gap rounded-sm border border-input bg-transparent px-control-x py-[calc((var(--ag-control-h)-1lh)/2-1px)] has-data-[slot=questionnaire-choice-description]:py-[max(4px,calc((var(--ag-control-h)-1lh)/2-1px))] text-start text-sm leading-snug transition-colors outline-none select-none hover:bg-muted/50 has-[>input:focus-visible]:border-ring has-[>input:focus-visible]:ring-1 has-[>input:focus-visible]:ring-ring data-invalid:border-destructive data-checked:border-primary/40 data-checked:bg-muted motion-reduce:transition-none",
        "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
      onChange={trackedOnChange}
    >
      <QuestionnairePrimitive.ChoiceInput
        data-density={density}
        data-slot="questionnaire-choice-input"
        className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
      />
      <span
        aria-hidden="true"
        data-density={density}
        data-slot="questionnaire-choice-indicator"
        className="pointer-events-none relative flex mt-[calc((1.375*var(--ag-control-text)-1rem)/2)] size-4 shrink-0 items-center justify-center rounded-sm border border-input group-data-[type=radio]/questionnaire-choice:rounded-full group-data-checked/questionnaire-choice:border-primary group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:text-primary-foreground"
      >
        <span
          data-density={density}
          data-slot="questionnaire-choice-indicator-dot"
          className="hidden size-2 rounded-full bg-primary-foreground group-data-[type=radio]/questionnaire-choice:group-data-checked/questionnaire-choice:block"
        />
        <CheckIcon
          data-density={density}
          data-slot="questionnaire-choice-indicator-check"
          className="hidden size-3.5 group-data-[type=checkbox]/questionnaire-choice:group-data-checked/questionnaire-choice:block"
        />
      </span>
      <QuestionnairePrimitive.ChoiceLabel
        data-density={density}
        data-slot="questionnaire-choice-label"
        className="flex min-w-0 flex-1 flex-col gap-0.5"
      >
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut
        data-density={density}
        data-slot="questionnaire-choice-shortcut"
        className="pointer-events-none ms-auto hidden [--shortcut-size:min(1.25rem,calc(var(--ag-control-h)-6px))] my-[calc((1.375*var(--ag-control-text)-var(--shortcut-size))/2)] size-(--shortcut-size) shrink-0 items-center justify-center rounded-sm border border-input bg-background font-mono text-[0.625rem] leading-none font-medium text-muted-foreground group-data-[shortcut]/questionnaire-choice:inline-flex"
      />
    </QuestionnairePrimitive.Choice>
  );
}

function QuestionnaireChoiceDescription({
  density,
  className,
  ...props
}: ComponentProps<"span"> & IDensityProps): ReactElement {
  return (
    <span
      data-density={density}
      data-slot="questionnaire-choice-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function QuestionnaireInput({
  analytics,
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Input> & IDensityProps & IAnalyticsProps): ReactElement {
  const analyticsInput = useAnalyticsInput("QuestionnaireInput", analytics, props);

  return (
    <div
      data-density={density}
      data-slot="questionnaire-input-wrapper"
      className="group/questionnaire-input relative w-full min-w-0"
    >
      <QuestionnairePrimitive.Input
        data-density={density}
        data-slot="questionnaire-input"
        // Choices show an invalid answer with their border alone; the field does the same, so the spacing between them holds.
        className={cn("aria-invalid:ring-0 aria-invalid:focus-visible:ring-1", className)}
        render={<Input analytics={false} />}
        {...props}
        {...analyticsInput}
      />
    </div>
  );
}

function QuestionnaireError({
  density,
  className,
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Error> & IDensityProps): ReactElement {
  return (
    <QuestionnairePrimitive.Error
      data-density={density}
      data-slot="questionnaire-error"
      className={cn("mt-2 text-sm text-destructive [[data-slot=questionnaire-item]>&]:mt-0", className)}
      {...props}
    />
  );
}

function QuestionnaireActions({ density, className, ...props }: ComponentProps<"div"> & IDensityProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="questionnaire-actions"
      className={cn(
        "grid min-h-control w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-control-gap",
        className,
      )}
      {...props}
    />
  );
}

/** Puts the action's icon before a plain text label; a label composed by the caller brings its own. */
function renderActionLabel(icon: ReactElement, label: ReactNode): ReactNode {
  if (typeof label !== "string") return label;
  return (
    <>
      {icon}
      <span data-slot="control-label">{label}</span>
    </>
  );
}

function QuestionnairePrevious({
  analytics,
  children,
  density,
  className,
  size = "default",
  variant = "outline",
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Previous> &
  Pick<ComponentProps<typeof Button>, "size" | "variant"> &
  IDensityProps &
  IAnalyticsProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback(
    "QuestionnairePrevious",
    analytics,
    { name: "ui.activate" },
    props.onClick,
  );

  return (
    <QuestionnairePrimitive.Previous
      data-density={density}
      data-slot="questionnaire-previous"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-1 row-start-1 motion-reduce:transition-none justify-self-start",
        className,
      )}
      {...props}
      onClick={trackedOnClick}
    >
      {renderActionLabel(
        <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />,
        children ?? "Previous",
      )}
    </QuestionnairePrimitive.Previous>
  );
}

function QuestionnaireSkip({
  analytics,
  children,
  density,
  className,
  size = "default",
  variant = "outline",
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Skip> &
  Pick<ComponentProps<typeof Button>, "size" | "variant"> &
  IDensityProps &
  IAnalyticsProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("QuestionnaireSkip", analytics, { name: "ui.activate" }, props.onClick);

  return (
    <QuestionnairePrimitive.Skip
      data-density={density}
      data-slot="questionnaire-skip"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-2 row-start-1 motion-reduce:transition-none justify-self-end",
        className,
      )}
      {...props}
      onClick={trackedOnClick}
    >
      {renderActionLabel(
        <SkipForwardIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />,
        children ?? "Skip",
      )}
    </QuestionnairePrimitive.Skip>
  );
}

function QuestionnaireNext({
  analytics,
  children,
  density,
  className,
  size = "default",
  variant = "default",
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Next> &
  Pick<ComponentProps<typeof Button>, "size" | "variant"> &
  IDensityProps &
  IAnalyticsProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("QuestionnaireNext", analytics, { name: "ui.activate" }, props.onClick);

  return (
    <QuestionnairePrimitive.Next
      data-density={density}
      data-slot="questionnaire-next"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 motion-reduce:transition-none justify-self-end",
        className,
      )}
      {...props}
      onClick={trackedOnClick}
    >
      {renderActionLabel(
        <ArrowRightIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />,
        children ?? "Next",
      )}
    </QuestionnairePrimitive.Next>
  );
}

function QuestionnaireSubmit({
  analytics,
  children,
  density,
  className,
  size = "default",
  variant = "default",
  ...props
}: ComponentProps<typeof QuestionnairePrimitive.Submit> &
  Pick<ComponentProps<typeof Button>, "size" | "variant"> &
  IDensityProps &
  IAnalyticsProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("QuestionnaireSubmit", analytics, { name: "ui.activate" }, props.onClick);

  return (
    <QuestionnairePrimitive.Submit
      data-density={density}
      data-slot="questionnaire-submit"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 motion-reduce:transition-none justify-self-end",
        className,
      )}
      {...props}
      onClick={trackedOnClick}
    >
      {renderActionLabel(<CheckIcon aria-hidden="true" data-icon="inline-start" />, children ?? "Submit")}
    </QuestionnairePrimitive.Submit>
  );
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
};
