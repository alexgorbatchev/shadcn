import type { ComponentProps, JSX } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Button } from "../../Button.js";
interface IShowMoreButtonProps extends Pick<ComponentProps<typeof Button>, "size"> {
  isExpanded: boolean;
  onExpandedChange: (isExpanded: boolean) => void;
  /** Id of the list or text the button folds. */
  controls: string;
  /** Says how much the folded state hides, such as "Show 3 more". */
  moreLabel: string;
}

/** Folds and unfolds the rest of a list or an output that starts shortened. */
export function ShowMoreButton({
  isExpanded,
  onExpandedChange,
  controls,
  moreLabel,
  size,
}: IShowMoreButtonProps): JSX.Element {
  const Icon = isExpanded ? ChevronUpIcon : ChevronDownIcon;
  return (
    <Button
      variant="ghost"
      size={size}
      aria-expanded={isExpanded}
      aria-controls={controls}
      onClick={() => onExpandedChange(!isExpanded)}
    >
      <Icon aria-hidden="true" data-icon="inline-start" />
      {isExpanded ? "Show less" : moreLabel}
    </Button>
  );
}
