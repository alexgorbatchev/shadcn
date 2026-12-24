import { useRef, useState, type ReactElement, type ReactNode } from "react";
import { CheckIcon, RotateCcwIcon, Share2Icon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import { Button } from "./Button.js";
import { CopyButton } from "./CopyButton.js";
import { FieldDescription, FieldGroup } from "./Field.js";
import { FormDialog } from "./FormDialog.js";
import { Textarea } from "./Textarea.js";

export interface ILinkDialogProps extends IDensityProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Names the dialog and what is shared, such as "Invitation link". */
  title: string;
  description?: ReactNode;
  url: string;
  /** What the reader must know before closing, such as when the link expires or that it is shown only once. */
  note?: ReactNode;
}

type LinkProblem = "copy" | "share";

const PROBLEM_MESSAGES: Record<LinkProblem, string> = {
  copy: "The browser refused to copy the link. It is selected above: copy it yourself.",
  share: "The link could not be shared. Copy it instead.",
};

function canShareUrl(url: string): boolean {
  // Missing on most desktop browsers and on plain-HTTP pages, whatever the DOM types say.
  return typeof navigator.share === "function" && (navigator.canShare?.({ url }) ?? true);
}

/**
 * Shows a link to hand to someone else, with copy and, where the device has one, its share sheet. The link stays
 * readable and selectable, so it can still be taken by hand when the browser refuses the clipboard.
 */
export function LinkDialog({
  open,
  onOpenChange,
  title,
  description,
  url,
  note,
  density,
}: ILinkDialogProps): ReactElement {
  const [problem, setProblem] = useState<LinkProblem | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  const share = async (): Promise<void> => {
    setProblem(null);
    try {
      await navigator.share({ title, url });
    } catch (error) {
      // Closing the share sheet rejects as well, and is not a failure.
      if (!(error instanceof DOMException && error.name === "AbortError")) setProblem("share");
    }
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={(next) => {
        setProblem(null);
        onOpenChange(next);
      }}
      title={title}
      description={description}
      density={density}
      cancelLabel="Done"
      cancelIcon={<CheckIcon aria-hidden="true" data-icon="inline-start" />}
      error={problem === null ? undefined : PROBLEM_MESSAGES[problem]}
      primaryAction={
        <>
          {open && canShareUrl(url) ? (
            <Button variant="outline" density={density} onClick={() => void share()}>
              <Share2Icon aria-hidden="true" data-icon="inline-start" />
              Share
            </Button>
          ) : null}
          <CopyButton
            variant="default"
            density={density}
            value={url}
            label="Copy link"
            failedLabel="Try copying again"
            failedIcon={RotateCcwIcon}
            onCopy={(isCopied) => {
              setProblem(isCopied ? null : "copy");
              if (!isCopied) field.current?.focus();
            }}
          />
        </>
      }
    >
      <FieldGroup density={density}>
        {/* Wraps, so the whole link shows and can be checked or typed out. */}
        <Textarea
          ref={field}
          startHeight="line"
          aria-label="Link"
          readOnly
          density={density}
          value={url}
          onFocus={(event) => event.currentTarget.select()}
        />
        {note != null && <FieldDescription>{note}</FieldDescription>}
      </FieldGroup>
    </FormDialog>
  );
}
