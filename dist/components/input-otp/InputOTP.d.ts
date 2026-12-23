import type { IAnalyticsProps } from "../../analytics/types.js";
import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { OTPInput } from "input-otp";
type InputOTPProps = IAnalyticsProps & ComponentProps<typeof OTPInput> & IDensityProps & {
    /**
     * Rewrites pasted text before it fills the slots. By default spaces and hyphens are dropped, so a code copied as
     * "123-456" or "123 456" fills every slot. Pass your own function for codes that contain them.
     */
    pasteTransformer?: (pasted: string) => string;
};
declare function InputOTP({ analytics, density, className, containerClassName, dir, pasteTransformer, ...props }: InputOTPProps): ReactElement;
declare function InputOTPGroup({ className, ...props }: ComponentProps<"div">): ReactElement;
type InputOTPSlotProps = ComponentProps<"div"> & {
    index: number;
};
declare function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps): ReactElement;
declare function InputOTPSeparator({ className, children, ...props }: ComponentProps<"div">): ReactElement;
export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
