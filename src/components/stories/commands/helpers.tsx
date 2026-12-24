import { useState, type ReactElement, type ReactNode } from "react";
import {
  CopyIcon,
  FileTextIcon,
  FootprintsIcon,
  HouseIcon,
  KeyboardIcon,
  PaletteIcon,
  PencilIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import { createCommands } from "../../command-core/createCommands";
import type { ICommand, ICommandEntry, ICommandsOptions } from "../../command-core/types";
import { CommandProvider } from "../../shortcuts/CommandProvider";
import { useCommands } from "../../shortcuts/hooks/useCommands";
import { useCommandSource } from "../../shortcuts/hooks/useCommandSource";
import { Input } from "../../Input";
import { Stack } from "../../Stack";
import { Text } from "../../Text";
import { Toggle } from "../../Toggle";

const PARTS = ["Wheel", "Door", "Roof"];
const COLORS = [
  "Amber",
  "Azure",
  "Coral",
  "Crimson",
  "Ivory",
  "Jade",
  "Lilac",
  "Moss",
  "Navy",
  "Ochre",
  "Plum",
  "Slate",
];
const DRAWINGS = ["Garage", "Gate", "Greenhouse", "Tree house"];

const ICONS: Readonly<Record<string, ReactNode>> = {
  color: <PaletteIcon aria-hidden />,
  delete: <Trash2Icon aria-hidden />,
  duplicate: <CopyIcon aria-hidden />,
  home: <HouseIcon aria-hidden />,
  "palette.open": <SearchIcon aria-hidden />,
  rename: <PencilIcon aria-hidden />,
  "shortcuts.edit": <PencilIcon aria-hidden />,
  "shortcuts.show": <KeyboardIcon aria-hidden />,
  walk: <FootprintsIcon aria-hidden />,
};

function renderIcon(entry: ICommandEntry): ReactNode {
  return entry.id.startsWith("drawing.") ? <FileTextIcon aria-hidden /> : ICONS[entry.id];
}

async function searchDrawings(query: string, onOpen: (name: string) => void): Promise<readonly ICommand[]> {
  if (query === "offline") throw new Error("The server is offline.");
  return DRAWINGS.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({
    id: `drawing.${name}`,
    label: name,
    run: () => onOpen(name),
  }));
}

function getSelectionReason(selection: readonly string[]): true | string {
  return selection.length > 0 || "Select a part first";
}

/** A small drawing app: parts to select, and commands that act on them. */
function DrawingApp(): ReactElement {
  const [selection, setSelection] = useState<readonly string[]>([]);
  const [action, setAction] = useState("None");
  const [isWalking, setWalking] = useState(false);
  const count = selection.length === 1 ? "1 part" : `${selection.length} parts`;
  const when = () => getSelectionReason(selection);
  useCommands([
    {
      id: "duplicate",
      label: "Duplicate",
      group: "Edit",
      shortcuts: ["Mod+D"],
      when,
      run: () => setAction(`Duplicated ${count}`),
    },
    {
      id: "rename",
      label: "Rename",
      group: "Edit",
      keywords: ["title"],
      shortcuts: ["F2"],
      when,
      run: () => setAction(`Renamed ${count}`),
    },
    {
      id: "color",
      label: "Set color",
      group: "Edit",
      shortcuts: ["C"],
      when,
      options: () =>
        COLORS.map((color) => ({
          id: `color.${color}`,
          label: color,
          run: () => setAction(`Painted ${count} ${color.toLowerCase()}`),
        })),
    },
    {
      id: "delete",
      label: selection.length > 0 ? `Delete ${count}` : "Delete",
      group: "Edit",
      shortcuts: ["Delete", "Backspace"],
      when,
      run: () => {
        setAction(`Deleted ${count}`);
        setSelection([]);
      },
    },
    { id: "home", label: "Go home", group: "Go to", shortcuts: ["G H"], run: () => setAction("Went home") },
    {
      id: "walk",
      label: "Walk",
      description: "Hold the key to keep walking",
      group: "View",
      shortcuts: ["W"],
      hold: true,
      run: () => {
        setWalking(true);
        return () => setWalking(false);
      },
    },
  ]);
  useCommandSource({
    group: "Drawings",
    minimumLength: 2,
    search: (query) => searchDrawings(query, (name) => setAction(`Opened ${name}`)),
  });
  return (
    <Stack gap="panel">
      <Stack direction="horizontal" gap="control">
        {PARTS.map((part) => (
          <Toggle
            key={part}
            variant="outline"
            pressed={selection.includes(part)}
            onPressedChange={(isPressed) =>
              setSelection((parts) => (isPressed ? [...parts, part] : parts.filter((other) => other !== part)))
            }
          >
            {part}
          </Toggle>
        ))}
      </Stack>
      <Input aria-label="Note" placeholder="Note" />
      <Text>
        Last action: <output aria-label="Last action">{action}</output>
      </Text>
      <Text>
        Walking: <output aria-label="Walking">{isWalking ? "Yes" : "No"}</output>
      </Text>
    </Stack>
  );
}

interface ICommandStoryProps extends Partial<Pick<ICommandsOptions<undefined>, "platform" | "presets" | "settings">> {
  children?: ReactNode;
}

/** The drawing app with its commands, for a story to add the parts it shows. */
export function CommandStory({ children, platform = "linux", presets, settings }: ICommandStoryProps): ReactElement {
  const [commands] = useState(() => createCommands({ context: () => undefined, platform, presets, settings }));
  return (
    <CommandProvider commands={commands} renderIcon={renderIcon}>
      <Stack gap="section">
        <DrawingApp />
        {children}
      </Stack>
    </CommandProvider>
  );
}
