import { useId, type JSX, type ComponentProps } from "react";
import { AlertTriangleIcon, ArrowUpIcon, XIcon } from "lucide-react";
import { Button } from "../../Button.js";
import { Field, FieldLabel } from "../../Field.js";
import { IconText } from "../../IconText.js";
import { Textarea } from "../../Textarea.js";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { useReceiptFocus } from "../hooks/useReceiptFocus.js";

export function EditMessage({
  value,
  discardedReplies,
  editing,
  onValueChange,
  onSave,
  onCancel,
  onStartEdit,
  onFocusCapture,
  onBlurCapture,
  ...props
}: IEditMessageProps): JSX.Element {
  const inputId = useId();
  const { receiptRef, focusHandlers } = useReceiptFocus({ onFocusCapture, onBlurCapture });
  if (!editing) {
    return (
      <div data-testid="EditMessage" className="flex w-full max-w-sm justify-end" {...props} {...focusHandlers}>
        <Button
          ref={(element) => {
            receiptRef.current = element;
          }}
          size="content"
          align="start"
          variant="secondary"
          disabled={!onStartEdit}
          onClick={onStartEdit}
        >
          {value}
        </Button>
      </div>
    );
  }
  return (
    <div
      data-testid="EditMessage"
      data-slot="edit-message"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-2")}
      {...props}
      {...focusHandlers}
    >
      <Field>
        <FieldLabel htmlFor={inputId}>Edit your message</FieldLabel>
        <Textarea
          ref={(element) => {
            receiptRef.current = element;
          }}
          id={inputId}
          value={value}
          readOnly={!onValueChange}
          onChange={(event) => onValueChange?.(event.target.value)}
          rows={2}
        />
      </Field>
      {discardedReplies > 0 && (
        <IconText
          render={<p />}
          inline={false}
          className="text-sm text-warning"
          startEnhancer={<AlertTriangleIcon aria-hidden="true" className="size-4" />}
        >
          sending discards {discardedReplies} {discardedReplies === 1 ? "reply" : "replies"}
        </IconText>
      )}
      <div className="flex flex-wrap justify-end gap-control-gap">
        <Button variant="outline" disabled={!onCancel} onClick={onCancel}>
          <XIcon aria-hidden="true" data-icon="inline-start" />
          Cancel
        </Button>
        <Button disabled={!onSave} onClick={onSave}>
          <ArrowUpIcon aria-hidden="true" data-icon="inline-start" />
          Send
        </Button>
      </div>
    </div>
  );
}

interface IEditMessageProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
  value: string;
  discardedReplies: number;
  editing: boolean;
  onValueChange?: (value: string) => void;
  onSave?: () => void;
  onCancel?: () => void;
  onStartEdit?: () => void;
}
