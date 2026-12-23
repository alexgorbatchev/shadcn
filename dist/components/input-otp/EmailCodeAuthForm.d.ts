import { type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
type EmailCodeAuthFormProps = IDensityProps & {
    /** Sends a code to the address. Rejecting keeps the email step and shows the error message. */
    onRequestCode: (email: string) => void | Promise<void>;
    /** Verifies the code for the address. Rejecting keeps the code step and shows the error message. */
    onVerifyCode: (email: string, code: string) => void | Promise<void>;
    /** Number of digits in the code. */
    codeLength?: number;
    defaultEmail?: string;
    title?: string;
    description?: ReactNode;
    footer?: ReactNode;
    /** Other sign-in methods below the email step, such as an OAuth provider link. */
    alternativeActions?: ReactNode;
    disabled?: boolean;
    /** Stable prefix for the forms' and fields' ids and names. Use a distinct prefix for each form on a page. */
    idPrefix?: string;
};
/** Passwordless sign-in: request a numeric code for an email address, then enter it. */
declare function EmailCodeAuthForm({ onRequestCode, onVerifyCode, codeLength, defaultEmail, title, description, footer, alternativeActions, disabled, idPrefix, density, }: EmailCodeAuthFormProps): ReactElement;
export { EmailCodeAuthForm };
export type { EmailCodeAuthFormProps };
