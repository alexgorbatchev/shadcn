import { Button } from "../../Button.js";
import { Alert, AlertTitle, AlertDescription } from "../../Alert.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { ShieldIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { mono } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export function GuardrailNotice({
  title,
  explanation,
  policy,
  alternatives,
  onPick,
  ...props
}: IGuardrailNoticeProps): JSX.Element {
  return (
    <Alert data-testid="GuardrailNotice" {...props}>
      <div className="flex items-start gap-2">
        <IconSlot>
          <ShieldIcon aria-hidden="true" className="size-4 text-warning" />
        </IconSlot>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-baseline gap-2">
              <AlertTitle>{title}</AlertTitle>
              <span className={cn(mono, "ms-auto shrink-0 text-muted-foreground")}>{policy}</span>
            </div>
            <AlertDescription>{explanation}</AlertDescription>
          </div>

          {alternatives.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-sm text-muted-foreground">try instead</span>
              {alternatives.map((alternative) =>
                onPick ? (
                  <Button
                    key={alternative}
                    type="button"
                    onClick={() => onPick(alternative)}
                    variant="ghost"
                    align="start"
                    size="content"
                    fullWidth
                  >
                    {alternative}
                  </Button>
                ) : (
                  <span key={alternative} className="text-start text-sm text-foreground">
                    {alternative}
                  </span>
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </Alert>
  );
}
interface IGuardrailNoticeProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "title" | "explanation" | "policy" | "alternatives" | "onPick">,
  "className" | "style"
> {
  title: string;
  explanation: string;
  policy: string;
  alternatives: readonly string[];
  onPick?: (alternative: string) => void;
}
