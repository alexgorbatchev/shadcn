/**
 * How every choice control looks: the 16px box or circle that `Checkbox`, `RadioGroupItem`, the option cards and
 * `Questionnaire` share, and the frame that the three kinds of choice card share. The state attributes are Base UI's.
 */

/**
 * Gives a mark without text the first-line baseline of text whose capitals it is centred on, so `items-baseline` puts it
 * in the middle of a label's first line in any font, at any size, however many lines follow.
 */
export const markBaselineClasses =
  "before:w-0 before:font-sans before:text-sm before:whitespace-pre before:content-['_'] before:[text-box:trim-both_cap_alphabetic]";

const markClasses = `${markBaselineClasses} relative flex size-4 shrink-0 items-center justify-center border border-input transition-colors data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground data-readonly:not-data-disabled:border-track data-readonly:not-data-disabled:bg-muted data-readonly:not-data-disabled:text-foreground forced-colors:data-checked:border-[Highlight] forced-colors:data-checked:bg-[Highlight] forced-colors:data-checked:text-[HighlightText]`;

export const checkboxMarkClasses = `${markClasses} rounded-xs [&_svg]:size-3.5`;

export const radioMarkClasses = `${markClasses} rounded-full`;

/** A mark that takes focus itself. Inside a choice card the card shows the focus instead. */
export const markControlClasses =
  "peer outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-(length:--focus-line) focus-visible:ring-focus focus-visible:ring-offset-1 focus-visible:ring-offset-background [[data-slot=field-label]:has(>[data-slot=field])_&]:focus-visible:ring-0 [[data-slot=field-label]:has(>[data-slot=field])_&]:focus-visible:ring-offset-0 data-disabled:cursor-not-allowed data-readonly:cursor-default aria-invalid:border-destructive aria-invalid:data-checked:border-destructive";

/** A card that is the choice itself: `OptionCard`, `OptionCheckboxCard` and `QuestionnaireChoice`. */
export const choiceCardClasses =
  "rounded-md border border-input transition-colors hover:bg-muted/50 data-checked:border-primary data-checked:bg-primary/10 data-checked:ring-1 data-checked:ring-primary data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground data-disabled:ring-0 data-disabled:data-checked:bg-muted data-readonly:not-data-disabled:cursor-default data-readonly:not-data-disabled:border-border data-readonly:not-data-disabled:bg-muted data-readonly:not-data-disabled:data-checked:border-muted-foreground data-readonly:not-data-disabled:data-checked:ring-muted-foreground forced-colors:data-checked:border-[Highlight]";

/** The same card drawn by a label around a `Field` with the control inside. */
export const choiceLabelCardClasses =
  "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-input has-[>[data-slot=field]]:transition-colors *:data-[slot=field]:p-panel-sm has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[data-readonly],[data-checked]]:hover:bg-muted/50 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[data-readonly]]:cursor-pointer has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[data-readonly]]:has-data-checked:border-primary has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[data-readonly]]:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[data-readonly]]:has-data-checked:ring-1 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[data-readonly]]:has-data-checked:ring-primary has-[>[data-slot=field]]:has-[:disabled,[data-disabled]]:border-dashed has-[>[data-slot=field]]:has-[:disabled,[data-disabled]]:border-muted-foreground has-[>[data-slot=field]]:has-[:disabled,[data-disabled]]:text-muted-foreground has-[>[data-slot=field]]:has-[[data-readonly]:not([data-disabled])]:bg-muted has-[>[data-slot=field]]:has-[[data-readonly]:not([data-disabled],[data-checked])]:border-border has-[>[data-slot=field]]:has-[[data-readonly][data-checked]:not([data-disabled])]:border-muted-foreground has-[>[data-slot=field]]:has-[[data-readonly][data-checked]:not([data-disabled])]:ring-1 has-[>[data-slot=field]]:has-[[data-readonly][data-checked]:not([data-disabled])]:ring-muted-foreground has-[>[data-slot=field]]:has-[:focus-visible]:outline-(length:--focus-line) has-[>[data-slot=field]]:has-[:focus-visible]:outline-offset-2 has-[>[data-slot=field]]:has-[:focus-visible]:outline-focus forced-colors:has-data-checked:border-[Highlight] forced-colors:has-data-checked:outline forced-colors:has-data-checked:outline-[Highlight]";
