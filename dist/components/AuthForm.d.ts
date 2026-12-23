import { type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
type AuthFormMode = "sign-in" | "sign-up" | "reset-password";
type AuthFormValues = {
    email: string;
    password: string;
    name: string;
};
type AuthFormProps = IDensityProps & {
    mode?: AuthFormMode;
    onSubmit: (values: AuthFormValues) => void | Promise<void>;
    footer?: ReactNode;
    alternativeActions?: ReactNode;
    disabled?: boolean;
    /** Shortest password accepted on sign-up; the browser enforces it and password generators follow it. */
    passwordMinLength?: number;
    /** Longest password accepted on sign-up; the browser enforces it and password generators follow it. */
    passwordMaxLength?: number;
    /** Stable prefix for the form's and fields' ids and names; each mode adds its own segment. */
    idPrefix?: string;
};
declare function AuthForm({ mode, onSubmit, footer, alternativeActions, disabled, passwordMinLength, passwordMaxLength, idPrefix, density, }: AuthFormProps): ReactElement;
export { AuthForm };
export type { AuthFormProps, AuthFormMode, AuthFormValues };
