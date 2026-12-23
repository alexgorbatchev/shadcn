import type { ReactElement, ReactNode, FormEventHandler } from "react";
import type { IDensityProps } from "../density/types.js";
type SettingsSectionProps = IDensityProps & {
    title: string;
    description?: ReactNode;
    children: ReactNode;
    onSubmit: FormEventHandler<HTMLFormElement>;
    saveLabel?: string;
    pending?: boolean;
    disabled?: boolean;
    footer?: ReactNode;
    destructive?: boolean;
};
declare function SettingsSection({ title, description, children, onSubmit, saveLabel, pending, disabled, footer, destructive, density, }: SettingsSectionProps): ReactElement;
export { SettingsSection };
export type { SettingsSectionProps };
