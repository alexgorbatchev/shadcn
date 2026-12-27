import type { Meta, StoryObj } from "storybook-react-rsbuild";
import {
  CheckIcon,
  CircleCheckIcon,
  CircleXIcon,
  EyeIcon,
  InfoIcon,
  PlayIcon,
  RotateCcwIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { useId, useState, type ReactElement, type ReactNode } from "react";
import { expect, within } from "storybook/test";
import { assertLayoutContained } from "../../../../.storybook/assertLayoutContained";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../Accordion";
import { Alert, AlertTitle } from "../../Alert";
import { Avatar, AvatarFallback } from "../../Avatar";
import { Badge } from "../../Badge";
import { Button } from "../../Button";
import { Card, CardContent, CardHeader } from "../../Card";
import { Checkbox } from "../../Checkbox";
import { DatePicker } from "../../calendar/DatePicker";
import { AnalyticsChart } from "../../chart";
import { DescriptionDetails, DescriptionList, DescriptionListItem, DescriptionTerm } from "../../DescriptionList";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../Dialog";
import { Field, FieldLabel, FieldTitle } from "../../Field";
import { Grid } from "../../Grid";
import { Heading } from "../../Heading";
import { Input } from "../../Input";
import { OptionSelect } from "../../OptionSelect";
import { PageHeader } from "../../PageHeader";
import { Progress, ProgressLabel, ProgressValue } from "../../Progress";
import { ScrollArea } from "../../ScrollArea";
import { SearchField } from "../../SearchField";
import { Slider } from "../../Slider";
import { Stack } from "../../Stack";
import { Switch } from "../../Switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../Table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../Tabs";
import { Textarea } from "../../Textarea";
import { ToggleGroup, ToggleGroupItem } from "../../ToggleGroup";

function Example({ title, children }: { title: string; children: ReactNode }): ReactElement {
  return (
    <Card>
      <CardHeader>
        <Heading level={2} size="base">
          {title}
        </Heading>
      </CardHeader>
      <CardContent>
        <Stack gap="panel">{children}</Stack>
      </CardContent>
    </Card>
  );
}

function ProjectForm(): ReactElement {
  const id = useId();
  const [name, setName] = useState("Atlas");
  const [environment, setEnvironment] = useState("Staging");
  const [date, setDate] = useState<Date>();
  const [notes, setNotes] = useState("");
  return (
    <Example title="Form fields">
      <Field>
        <FieldLabel htmlFor={id}>Project name</FieldLabel>
        <Input id={id} value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-environment`}>Environment</FieldLabel>
        <OptionSelect
          id={`${id}-environment`}
          width="full"
          value={environment}
          onValueChange={setEnvironment}
          options={["Development", "Staging", "Production"].map((value) => ({ value, label: value }))}
        />
      </Field>
      <Field>
        <FieldTitle>Release date</FieldTitle>
        <DatePicker label="Release date" value={date} onValueChange={setDate} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-notes`}>Release notes</FieldLabel>
        <Textarea
          id={`${id}-notes`}
          placeholder="What changed?"
          value={notes}
          bounded
          onChange={(event) => setNotes(event.target.value)}
        />
      </Field>
      <Dialog>
        <DialogTrigger disabled={!name.trim()} render={<Button hitArea="large" />}>
          <EyeIcon data-icon="inline-start" />
          Preview
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Release preview</DialogTitle>
            <DialogDescription>These values stay in this example.</DialogDescription>
          </DialogHeader>
          <ScrollArea>
            <DescriptionList orientation="aligned" className="group-data-has-overflow-y/scroll-area:pe-3">
              <DescriptionListItem>
                <DescriptionTerm>Project</DescriptionTerm>
                <DescriptionDetails>{name}</DescriptionDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionTerm>Environment</DescriptionTerm>
                <DescriptionDetails>{environment}</DescriptionDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionTerm>Release date</DescriptionTerm>
                <DescriptionDetails>
                  {date?.toLocaleDateString("en-US", { dateStyle: "medium" }) ?? "Unscheduled"}
                </DescriptionDetails>
              </DescriptionListItem>
              {notes.trim() && (
                <DescriptionListItem>
                  <DescriptionTerm>Release notes</DescriptionTerm>
                  <DescriptionDetails>{notes}</DescriptionDetails>
                </DescriptionListItem>
              )}
            </DescriptionList>
          </ScrollArea>
          <DialogFooter>
            <DialogClose render={<Button hitArea="large" />}>
              <CheckIcon data-icon="inline-start" />
              Done
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  );
}

const builds = [
  { day: "Mon", web: 16, api: 24, jobs: 12 },
  { day: "Tue", web: 24, api: 28, jobs: 18 },
  { day: "Wed", web: 18, api: 16, jobs: 8 },
  { day: "Thu", web: 38, api: 36, jobs: 14 },
  { day: "Fri", web: 32, api: 28, jobs: 15 },
  { day: "Sat", web: 12, api: 16, jobs: 6 },
  { day: "Sun", web: 20, api: 24, jobs: 10 },
];

function BuildChart(): ReactElement {
  const [type, setType] = useState<"bar" | "area">("bar");
  return (
    <Example title="Build activity">
      <ToggleGroup
        aria-label="Chart type"
        required
        layout="fill"
        variant="outline"
        spacing={0}
        value={[type]}
        onValueChange={([value]) => setType(value === "bar" ? "bar" : "area")}
      >
        <ToggleGroupItem value="bar">Bars</ToggleGroupItem>
        <ToggleGroupItem value="area">Areas</ToggleGroupItem>
      </ToggleGroup>
      <AnalyticsChart
        label="Daily builds by service"
        data={builds}
        index="day"
        series={[
          { key: "web", label: "Web", type, stackId: "builds" },
          { key: "api", label: "API", type, stackId: "builds" },
          { key: "jobs", label: "Jobs", type, stackId: "builds" },
        ]}
      />
    </Example>
  );
}

const team = [
  { name: "Ada Lin", initials: "AL", status: "Online", variant: "success" },
  { name: "Ben Cole", initials: "BC", status: "Away", variant: "warning" },
  { name: "Lea Park", initials: "LP", status: "Busy", variant: "destructive" },
  { name: "Max Wu", initials: "MW", status: "On leave", variant: "outline" },
  { name: "Sam Diaz", initials: "SD", status: "Offline", variant: "secondary" },
  { name: "Zoe Roy", initials: "ZR", status: "Focus", variant: "default" },
] as const;

function TeamTable(): ReactElement {
  const [query, setQuery] = useState("");
  const matches = team.filter(({ name, status }) =>
    `${name} ${status}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Example title="Team">
      <SearchField label="Filter team" placeholder="Filter by name or status" value={query} onValueChange={setQuery} />
      <Table aria-label="Team members">
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead textAlign="end">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {matches.map(({ name, initials, status, variant }) => (
            <TableRow key={name}>
              <TableCell>
                <Stack direction="horizontal" gap="control" align="center">
                  <Avatar aria-hidden="true">
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  {name}
                </Stack>
              </TableCell>
              <TableCell textAlign="end">
                <Badge variant={variant}>{status}</Badge>
              </TableCell>
            </TableRow>
          ))}
          {matches.length === 0 && (
            <TableRow>
              <TableCell colSpan={2} textAlign="center">
                No matching members
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Example>
  );
}

function Rollout(): ReactElement {
  const id = useId();
  const [progress, setProgress] = useState(60);
  const [batch, setBatch] = useState(20);
  return (
    <Example title="Rollout controls">
      <Progress value={progress}>
        <ProgressLabel>Traffic migrated</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Field>
        <FieldTitle>Batch size · {batch}%</FieldTitle>
        <Slider
          value={batch}
          min={5}
          max={100}
          step={5}
          onValueChange={setBatch}
          getAriaLabel={() => "Batch size"}
          getAriaValueText={(value) => `${value}%`}
        />
      </Field>
      <Stack direction="horizontal" gap="control" wrap>
        <Button
          variant="success"
          onClick={() => setProgress(Math.min(100, progress + batch))}
          disabled={progress === 100}
        >
          <PlayIcon data-icon="inline-start" />
          Advance
        </Button>
        <Button variant="destructive" onClick={() => setProgress(0)} disabled={progress === 0}>
          <XIcon data-icon="inline-start" />
          Roll back
        </Button>
      </Stack>
      <Field orientation="horizontal">
        <Switch id={id} defaultChecked />
        <FieldLabel htmlFor={id}>Automatic checks</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id={`${id}-notify`} defaultChecked />
        <FieldLabel htmlFor={`${id}-notify`}>Notify the team</FieldLabel>
      </Field>
    </Example>
  );
}

function KitchenSink(): ReactElement {
  const [revision, setRevision] = useState(0);
  return (
    <Stack gap="panel" className="@container">
      <PageHeader
        title="Kitchen Sink"
        titleSize="2xl"
        description="Use the theme toolbar."
        actions={
          <Button variant="outline" hitArea="large" onClick={() => setRevision((value) => value + 1)}>
            <RotateCcwIcon data-icon="inline-start" />
            Reset
          </Button>
        }
      />
      <Grid key={revision} className="@min-[37rem]:grid-cols-2 @min-[56rem]:grid-cols-3">
        <ProjectForm />
        <BuildChart />
        <TeamTable />
        <Rollout />
        <Example title="Alerts">
          <Alert variant="success">
            <CircleCheckIcon />
            <AlertTitle>Build passed</AlertTitle>
          </Alert>
          <Alert variant="info">
            <InfoIcon />
            <AlertTitle>Preview available</AlertTitle>
          </Alert>
          <Alert variant="warning">
            <TriangleAlertIcon />
            <AlertTitle>Storage nearly full</AlertTitle>
          </Alert>
          <Alert variant="destructive">
            <CircleXIcon />
            <AlertTitle>Deployment failed</AlertTitle>
          </Alert>
        </Example>
        <Example title="Tabs & disclosures">
          <Tabs defaultValue="design">
            <TabsList aria-label="Preview guide">
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="controls">Controls</TabsTrigger>
            </TabsList>
            <TabsContent value="design">
              <Accordion defaultValue={["preset"]}>
                <AccordionItem value="preset">
                  <AccordionTrigger>Color presets</AccordionTrigger>
                  <AccordionContent>
                    Use the paintbrush in the toolbar to change the palette across all examples.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="mode">
                  <AccordionTrigger>Color mode</AccordionTrigger>
                  <AccordionContent>Choose light, dark or system mode independently of the preset.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="density">
                  <AccordionTrigger>Density</AccordionTrigger>
                  <AccordionContent>
                    Compare compact, comfortable and touch spacing on the same controls.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>
            <TabsContent value="controls">
              Preview opens the current form values in a dialog. Reset restores all examples and keeps your toolbar
              choices.
            </TabsContent>
          </Tabs>
        </Example>
      </Grid>
    </Stack>
  );
}

const meta: Meta<typeof KitchenSink> = {
  title: "@alexgorbatchev/shadcn/components/showcase/KitchenSink",
  component: KitchenSink,
  tags: ["test", "landing"],
  parameters: {
    controls: { disable: true },
    // Keep the three theme controls together on small screens. Component stories retain the inspection tools.
    toolbar: {
      remount: { hidden: true },
      zoom: { hidden: true },
      "storybook/background": { hidden: true },
      "storybook/measure-addon/tool": { hidden: true },
      "storybook/outline": { hidden: true },
      "storybook/viewport/tool": { hidden: true },
      "storybook/a11y/panel": { hidden: true },
      addons: { hidden: true },
      "open-in-editor": { hidden: true },
      isolationMode: { hidden: true },
    },
    docs: {
      description: {
        component: "Try form controls, overlays, charts, tables and feedback together in the active theme.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof KitchenSink>;

export const Default: Story = {
  name: "Kitchen Sink",
  render: () => <KitchenSink />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { level: 1, name: "Kitchen Sink" })).toBeVisible();
    await expect(canvas.getByRole("region", { name: "Daily builds by service" })).toBeVisible();
    await assertLayoutContained(canvasElement);
  },
};
