import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { useContext } from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import { cn } from "../../utils/cn.js";

type InputOTPProps = IAnalyticsProps &
  ComponentProps<typeof OTPInput> &
  IDensityProps & {
    /**
     * Rewrites pasted text before it fills the slots. By default spaces and hyphens are dropped, so a code copied as
     * "123-456" or "123 456" fills every slot. Pass your own function for codes that contain them.
     */
    pasteTransformer?: (pasted: string) => string;
  };

function removeCodeSeparators(pasted: string): string {
  // \p{Pd} covers the en dash and the non-breaking hyphen that mail clients substitute.
  return pasted.replace(/[\s\p{Pd}]+/gu, "");
}

function InputOTP({
  analytics,
  density,
  className,
  containerClassName,
  dir,
  pasteTransformer = removeCodeSeparators,
  ...props
}: InputOTPProps): ReactElement {
  const onComplete = useAnalyticsCallback("InputOTP", analytics, { name: "ui.commit" }, props.onComplete);
  return (
    <div
      data-slot="input-otp"
      data-density={density}
      dir={dir}
      className="inline-flex max-w-full min-w-0 [&:has(input:disabled)_[data-slot=input-otp-slot]]:border-dashed [&:has(input:disabled)_[data-slot=input-otp-slot]]:border-muted-foreground [&:has(input:disabled)_[data-slot=input-otp-slot]]:bg-transparent [&:has(input:disabled)_[data-slot=input-otp-slot]]:text-muted-foreground [&:has(input[readonly]:not(:disabled))_[data-slot=input-otp-slot]]:bg-muted [&:has(input[readonly]:not(:disabled))_[data-slot=input-otp-slot]:not([data-active=true])]:border-border [&:has(input[aria-invalid=true])_[data-slot=input-otp-slot]]:border-destructive [&:has(input[aria-invalid=true])_[data-slot=input-otp-slot]]:[--slot-ring:var(--destructive)]"
    >
      <OTPInput
        dir={dir}
        data-slot="input-otp-control"
        // The password-manager shim widens the invisible input by 40px. Contain that width during resize
        // without clipping the visible slots or their focus rings.
        containerClassName={cn(
          "flex min-w-0 items-center gap-control-gap [&>div:has(>[data-input-otp])]:overflow-clip",
          containerClassName,
        )}
        spellCheck={false}
        className={cn("disabled:cursor-not-allowed", className)}
        pasteTransformer={pasteTransformer}
        {...props}
        onComplete={onComplete}
      />
    </div>
  );
}

function InputOTPGroup({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div data-slot="input-otp-group" className={cn("flex min-w-0 items-center", className)} {...props} />;
}

type InputOTPSlotProps = ComponentProps<"div"> & { index: number };

function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps): ReactElement {
  const { char, placeholderChar, hasFakeCaret, isActive } = useContext(OTPInputContext).slots[index] ?? {};
  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      aria-hidden="true"
      className={cn(
        // 12px above a control at every density, and the digit follows. Slots give up width, never height, so a long
        // code still fits a narrow form.
        "[--slot-ring:var(--focus-color)] relative flex h-[calc(var(--ag-control-h)+12px)] w-[calc(var(--ag-control-h)+12px)] min-w-0 items-center justify-center border-y border-e border-input bg-field text-[length:calc((var(--ag-control-h)+12px)*0.45)] leading-none first:rounded-s-sm first:border-s last:rounded-e-sm data-[active=true]:z-10 data-[active=true]:border-(--slot-ring) data-[active=true]:ring-(length:--focus-extra) data-[active=true]:ring-(--slot-ring)",
        // A slot after the first borrows its neighbour's border, so its edge is a pixel wider on that side.
        "data-[active=true]:not-first:shadow-[-1px_0_0_var(--focus-extra)_var(--slot-ring)] rtl:data-[active=true]:not-first:shadow-[1px_0_0_var(--focus-extra)_var(--slot-ring)]",
        className,
      )}
      {...props}
    >
      {/* The caret takes the place of the placeholder it would otherwise be drawn through. */}
      {char ?? (hasFakeCaret ? null : <span className="text-muted-foreground">{placeholderChar}</span>)}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute h-1/2 w-px animate-caret-blink bg-foreground motion-reduce:animate-none" />
      )}
    </div>
  );
}

function InputOTPSeparator({ className, children, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="input-otp-separator"
      aria-hidden="true"
      className={cn("flex shrink-0 items-center text-muted-foreground [&_svg]:size-4", className)}
      {...props}
    >
      {children ?? <MinusIcon />}
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
