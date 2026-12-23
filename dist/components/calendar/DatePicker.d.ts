import { type ComponentProps, type ReactElement } from "react";
import type { DateRange } from "@daypicker/react";
import type { IDensityProps } from "../../density/types.js";
import { Calendar } from "./Calendar.js";
type PickerCalendarProps = Omit<ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect" | "required" | "locale">;
type DatePickerProps = IDensityProps & {
    label: string;
    value?: Date;
    defaultValue?: Date;
    onValueChange?: (value: Date | undefined) => void;
    disabled?: boolean;
    name?: string;
    placeholder?: string;
    locale?: ComponentProps<typeof Calendar>["locale"];
    calendarProps?: PickerCalendarProps;
};
type DateRangePickerProps = Omit<DatePickerProps, "value" | "defaultValue" | "onValueChange" | "name"> & {
    value?: DateRange;
    defaultValue?: DateRange;
    onValueChange?: (value: DateRange | undefined) => void;
    startName?: string;
    endName?: string;
};
declare function DatePicker(props: DatePickerProps): ReactElement;
declare function DateRangePicker(props: DateRangePickerProps): ReactElement;
export { DatePicker, DateRangePicker };
export type { DatePickerProps, DateRangePickerProps };
