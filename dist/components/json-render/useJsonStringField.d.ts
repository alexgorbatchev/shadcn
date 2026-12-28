import type { JsonProps } from "./catalog.js";
type StringFieldOptions = Pick<JsonProps<"Input">, "value" | "label" | "checks" | "validateOn">;
type ValidationEvent = "blur" | "change";
export declare function useJsonStringField(props: StringFieldOptions, path: string | undefined, defaultEvent: ValidationEvent, fallback?: string): {
    field: import("./JsonForm.js").IJsonField;
    value: string;
    setValue: (value: string) => void;
    validateAt: (event: ValidationEvent) => void;
};
export {};
