import { type ReactElement, type ReactNode } from "react";
/**
 * How bound answer controls render:
 * - `edit`: ordinary controls.
 * - `locked`: controls stay in place but take no input, for example while the answers are being sent.
 * - `values`: each control renders its label and its value as text, for example on a read-only page.
 *
 * Reading controls (Tabs, Collapsible, Dialog, Drawer) work in every mode.
 */
export type JsonFormMode = "edit" | "locked" | "values";
interface IJsonFormContext {
    mode: JsonFormMode;
    errors: Readonly<Record<string, string>>;
    defaults: readonly string[];
    changed: readonly string[];
    hiddenLabels: readonly string[];
}
export interface IJsonFormProviderProps {
    mode?: JsonFormMode;
    /**
     * Field messages keyed by binding path, such as `{ "/answers/company": "Company: Enter a name" }`. While a provider is
     * present, the consumer owns every field message: the controls show these messages and never their own checks'
     * messages, so no message appears before the consumer decides to show it.
     */
    errors?: Readonly<Record<string, string>>;
    /**
     * Binding paths whose value is still the one the author set, such as `["/answers/oncall"]`. Each of those controls
     * shows a "Default" tag beside its label until its value changes, so a person can tell a value they chose from one
     * they never touched.
     */
    defaults?: readonly string[];
    /**
     * Binding paths whose value differs from the last submitted answer, such as `["/answers/headline"]`. Each of those
     * controls shows a "Changed" tag in its own label row, beside Required and Default.
     */
    changed?: readonly string[];
    /**
     * Binding paths whose label a surrounding heading already shows, such as `["/answers/goal"]` under a heading that asks
     * the same question. Each of those controls hides its label visually and keeps it as its accessible name; its tags
     * stay visible. Applies to controls whose label sits above them (Input, Textarea, Select, Radio, DropdownMenu,
     * ToggleGroup) and to read-only values; a Switch, Checkbox or Slider keeps the label beside it, which names the control.
     */
    hiddenLabels?: readonly string[];
    children?: ReactNode;
}
/**
 * Sets the mode, the field messages, the default-valued fields, the changed fields, and the fields with hidden labels of
 * the bound controls inside it.
 */
export declare function JsonFormProvider({ mode, errors, defaults, changed, hiddenLabels, children, }: IJsonFormProviderProps): ReactElement;
/** The nearest `JsonFormProvider`'s mode and messages, or `undefined` outside one. */
export declare function useJsonForm(): IJsonFormContext | undefined;
type Reveal = () => void;
export interface IJsonRevealScopeProps {
    /** Opens this container: selects its tab, expands its section or opens its dialog. */
    onReveal: () => void;
    children?: ReactNode;
}
/** Marks its children as hidden behind a container that `useJsonReveal` can open. Scopes nest. */
export declare function JsonRevealScope({ onReveal, children }: IJsonRevealScopeProps): ReactElement;
/**
 * Returns a function that opens every container hiding the calling component, outermost first: the tab whose panel
 * holds it and each collapsed section around it. The containers render the change on the next frame, so focus or
 * scroll the target after it.
 */
export declare function useJsonReveal(): Reveal;
interface IValidationCheck {
    type: string;
}
export interface IJsonFieldOptions {
    /** The control's binding path; messages are keyed by it. */
    path?: string;
    label?: string | null;
    checks?: readonly IValidationCheck[] | null;
    /** The control's own validation messages, shown only outside a `JsonFormProvider`. */
    ownErrors?: readonly string[];
}
export interface IJsonField {
    /** The label without a trailing "*": the "Required" tag replaces it. */
    label: string;
    isRequired: boolean;
    /** The value is still the author's default (`JsonFormProvider`'s `defaults`); the label shows a "Default" tag. */
    isDefault: boolean;
    /** The value differs from the last submitted answer (`JsonFormProvider`'s `changed`); the label shows a "Changed" tag. */
    isChanged: boolean;
    /** A surrounding heading already shows the label (`JsonFormProvider`'s `hiddenLabels`); it is hidden visually. */
    isLabelHidden: boolean;
    error?: string;
    mode: JsonFormMode;
    messageId: string;
    /** ARIA state for the control: required, invalid and described by its message. */
    controlProps: {
        "aria-required"?: true;
        "aria-invalid"?: true;
        "aria-describedby"?: string;
    };
}
/** Removes a trailing "*" an author typed to mark a required question. */
export declare function stripRequiredMark(label: string): string;
/** A bound control's label, required state, message and mode, from its props and the nearest `JsonFormProvider`. */
export declare function useJsonField({ path, label, checks, ownErrors }: IJsonFieldOptions): IJsonField;
export interface IJsonFieldLabelProps {
    field: IJsonField;
    id?: string;
    htmlFor?: string;
}
/**
 * The field's "Required", "Default", and "Changed" tags, in that order; nothing when none apply. "Required" and
 * "Changed" belong to editable forms, so read-only values omit them.
 */
export declare function JsonFieldTags({ field }: {
    field: IJsonField;
}): ReactElement | null;
/**
 * The field's label followed by its "Required", "Default", and "Changed" tags. A hidden label stays in place for
 * assistive technology; with no tags to show, the whole row is hidden visually.
 */
export declare function JsonFieldLabel({ field, id, htmlFor }: IJsonFieldLabelProps): ReactElement | null;
/** What an answer control the author left empty shows instead of a value it would not send. */
export declare const NOT_SET_TEXT = "Not answered";
/** The field's message, referenced by the control's `aria-describedby`. */
export declare function JsonFieldMessage({ field }: {
    field: IJsonField;
}): ReactElement | null;
export interface IJsonFieldValueProps {
    field: IJsonField;
    /** The value as text; empty renders "No answer". */
    text: string;
    /** Hides the visible label when a surrounding heading already names this value; the group keeps its accessible name. */
    hideLabel?: boolean;
}
/** The field as read-only text: its label, then its value, grouped and named by the label. */
export declare function JsonFieldValue({ field, text, hideLabel: isHideRequested, }: IJsonFieldValueProps): ReactElement;
export {};
