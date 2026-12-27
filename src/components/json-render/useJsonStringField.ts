import { useBoundProp, useFieldValidation } from "@json-render/react";
import { useState } from "react";
import { useJsonField, useJsonForm } from "./JsonForm.js";
import type { JsonProps } from "./catalog.js";

type StringFieldOptions = Pick<JsonProps<"Input">, "value" | "label" | "checks" | "validateOn">;
type ValidationEvent = "blur" | "change";

export function useJsonStringField(
  props: StringFieldOptions,
  path: string | undefined,
  defaultEvent: ValidationEvent,
  fallback = "",
) {
  const form = useJsonForm();
  const [boundValue, setBoundValue] = useBoundProp<string>(props.value ?? undefined, path);
  const [localValue, setLocalValue] = useState(props.value ?? fallback);
  const validateOn = props.validateOn ?? defaultEvent;
  // Inside a JsonFormProvider the consumer owns the field's messages.
  const validation = path && props.checks?.length && !form ? { checks: props.checks, validateOn } : undefined;
  const { errors, validate } = useFieldValidation(path ?? "", validation);
  const field = useJsonField({ path, label: props.label, checks: props.checks, ownErrors: errors });

  function validateAt(event: ValidationEvent): void {
    if (validation && validateOn === event) validate();
  }

  return {
    field,
    value: path ? (boundValue ?? "") : localValue,
    setValue: path ? setBoundValue : setLocalValue,
    validateAt,
  };
}
