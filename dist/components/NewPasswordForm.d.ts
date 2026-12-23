import { type ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type NewPasswordFormValues = {
    /** The current password, or an empty string when `requireCurrentPassword` is off. */
    currentPassword: string;
    password: string;
};
type NewPasswordFormProps = IDensityProps & {
    /** The account's login email. It renders as a visible read-only field so password managers save the right login. */
    username: string;
    /** Ask for the current password first, as a change-password form does. */
    requireCurrentPassword?: boolean;
    /** Shortest password the server accepts; the browser enforces it and password generators follow it. */
    minLength?: number;
    /** Longest password the server accepts; the browser enforces it and password generators follow it. */
    maxLength?: number;
    /** Accessible name of the form. Defaults to "Change password" or "Set password". */
    label?: string;
    /** Submit button text. Defaults to the form label. */
    submitLabel?: string;
    /** Receives the passwords once both new-password fields match. Rejecting shows the error message. */
    onSubmit: (values: NewPasswordFormValues) => void | Promise<void>;
    /** Stable prefix for the form's and fields' ids and names. Use a distinct prefix for each form on a page. */
    idPrefix?: string;
    disabled?: boolean;
};
/** Sets or changes the password of a known account, such as from an invite link, a reset link, or a profile page. */
declare function NewPasswordForm({ username, requireCurrentPassword, minLength, maxLength, label, submitLabel, onSubmit, idPrefix, disabled, density, }: NewPasswordFormProps): ReactElement;
export { NewPasswordForm };
export type { NewPasswordFormProps, NewPasswordFormValues };
