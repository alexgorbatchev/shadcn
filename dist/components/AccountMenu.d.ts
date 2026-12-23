import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type AccountAction = "profile" | "settings" | "sign-out";
type AccountMenuProps = IDensityProps & {
    name: string;
    email?: string;
    image?: string;
    onAction: (action: AccountAction) => void;
};
declare function AccountMenu({ name, email, image, onAction, density }: AccountMenuProps): ReactElement;
export { AccountMenu };
export type { AccountMenuProps, AccountAction };
