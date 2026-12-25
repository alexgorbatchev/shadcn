import { useState, type ReactElement } from "react";
import { UserPlusIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../../../src/components/Avatar";
import { Button } from "../../../src/components/Button";
import { Card } from "../../../src/components/Card";
import { FormDialog } from "../../../src/components/FormDialog";
import { Input } from "../../../src/components/Input";
import { Label } from "../../../src/components/Label";
import { OptionSelect } from "../../../src/components/OptionSelect";
import { ScrollArea } from "../../../src/components/ScrollArea";
import { SearchField } from "../../../src/components/SearchField";
import { SampleTitle } from "./SampleTitle";

const ROLES = ["Admin", "Editor", "Viewer"].map((role) => ({ label: role, value: role }));
const TEAM = [
  { name: "Ada Reyes", role: "Admin" },
  { name: "Noah Chen", role: "Editor" },
  { name: "Mina Park", role: "Viewer" },
  { name: "Ezra Ali", role: "Editor" },
];

export function Team(): ReactElement {
  const [team, setTeam] = useState(TEAM);
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const taken = team.some((member) => member.name.toLowerCase() === name.trim().toLowerCase());
  const members = team.filter((member) => member.name.toLowerCase().includes(filter.toLowerCase().trim()));

  return (
    <Card className="sample">
      <div className="row">
        <SampleTitle path="forms/option-select">Team access</SampleTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setName("");
            setOpen(true);
          }}
        >
          <UserPlusIcon aria-hidden data-icon="inline-start" />
          Add member
        </Button>
      </div>
      <SearchField label="Filter members" placeholder="Filter members…" value={filter} onValueChange={setFilter} />
      <ScrollArea className="-mx-1 max-h-60">
        <ul className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-4 p-1">
          {members.map((member) => (
            <li key={member.name} className="col-span-full grid grid-cols-subgrid items-center">
              <Avatar aria-hidden>
                <AvatarFallback>
                  {member.name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="wrap-anywhere">{member.name}</span>
              <OptionSelect
                aria-label={`Role for ${member.name}`}
                options={ROLES}
                width="full"
                value={member.role}
                onValueChange={(role) => setTeam(team.map((item) => (item === member ? { ...item, role } : item)))}
              />
            </li>
          ))}
        </ul>
        {!members.length && (
          <p role="status" className="p-1 text-muted-foreground">
            No matching members.
          </p>
        )}
      </ScrollArea>
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="Add team member"
        description="This adds a viewer to the demo team for this visit."
        submitIcon={<UserPlusIcon />}
        submitLabel="Add member"
        submitDisabled={!name.trim() || taken}
        error={taken ? "This name is already on the team." : undefined}
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim() || taken) return;
          setTeam([{ name: name.trim(), role: "Viewer" }, ...team]);
          setFilter("");
          setOpen(false);
        }}
      >
        <Label htmlFor="member-name" className="mb-2">
          Name
        </Label>
        <Input
          id="member-name"
          required
          maxLength={40}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </FormDialog>
    </Card>
  );
}
