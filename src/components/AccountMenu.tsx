import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "./DropdownMenu.js";
import { Button } from "./Button.js";
import { Avatar, AvatarImage, AvatarFallback } from "./Avatar.js";
import { getInitials } from "../utils/getInitials.js";
type AccountAction = "profile" | "settings" | "sign-out";
type AccountMenuProps = IDensityProps & {
  name: string;
  email?: string;
  image?: string;
  onAction: (action: AccountAction) => void;
};
function AccountMenu({ name, email, image, onAction, density }: AccountMenuProps): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        // A sidebar collapsed to icons has room for the avatar only; the button's label still carries the name.
        render={
          <Button
            variant="ghost"
            density={density}
            className="group-data-[collapsible=icon]:w-control group-data-[collapsible=icon]:px-0"
          />
        }
        aria-label={`Account menu for ${name}`}
      >
        <Avatar size="control">
          <AvatarImage src={image} alt="" />
          {/* The button takes the avatar's own fill while it is pointed at or open, so the avatar changes places with it. */}
          <AvatarFallback className="group-hover/button:bg-background group-aria-expanded/button:bg-background">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <span className="group-data-[collapsible=icon]:hidden">{name}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent density={density} align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{email ?? name}</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => onAction("profile")}>Profile</DropdownMenuItem>
          <DropdownMenuItem onClick={() => onAction("settings")}>Settings</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => onAction("sign-out")}>Sign out</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export { AccountMenu };
export type { AccountMenuProps, AccountAction };
