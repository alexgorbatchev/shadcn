import { type ComponentProps, type JSX } from "react";
export type ElicitationState = "request" | "accepted" | "declined";
export interface IElicitationField {
    name: string;
    label: string;
    value: string;
    kind: "text" | "choice" | "toggle";
    options?: readonly string[];
    required?: boolean;
}
interface IElicitationFormProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    server: string;
    message: string;
    fields: readonly IElicitationField[];
    state: ElicitationState;
    onFieldChange?: (name: string, value: string) => void;
    onAccept?: () => void;
    onDecline?: () => void;
}
export declare function ElicitationForm({ server, message, fields, state, onFieldChange, onAccept, onDecline, ...props }: IElicitationFormProps): JSX.Element;
export {};
