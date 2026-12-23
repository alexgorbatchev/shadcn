import type { IAnalyticsProps } from "../../analytics/types.js";
import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { OTPInput } from "input-otp";
type InputOTPProps = IAnalyticsProps & ComponentProps<typeof OTPInput> & IDensityProps;
declare function InputOTP({ analytics, density, className, containerClassName, dir, ...props }: InputOTPProps): ReactElement;
declare function InputOTPGroup({ className, ...props }: ComponentProps<"div">): ReactElement;
type InputOTPSlotProps = ComponentProps<"div"> & {
    index: number;
};
declare function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps): ReactElement;
declare function InputOTPSeparator({ className, children, ...props }: ComponentProps<"div">): ReactElement;
export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
