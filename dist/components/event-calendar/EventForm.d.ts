import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
type EventDraft = {
    title: string;
    start: Date;
    end: Date;
    allDay: boolean;
};
type EventFormProps = IDensityProps & {
    label: string;
    initialValue: EventDraft;
    onSave: (value: EventDraft) => void | Promise<void>;
    onCancel?: () => void;
    disabled?: boolean;
};
declare function EventForm({ label, initialValue, onSave, onCancel, disabled, density }: EventFormProps): ReactElement;
export { EventForm };
export type { EventFormProps, EventDraft };
