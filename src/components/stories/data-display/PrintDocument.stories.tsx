import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, spyOn, userEvent, within } from "storybook/test";
import { PrinterIcon } from "lucide-react";
import { Button } from "../../Button";
import { PrintDocument, PrintEntry, PrintLink, PrintNote, PrintSection } from "../../PrintDocument";
import { Stack } from "../../Stack";
import { Text } from "../../Text";

const meta: Meta<typeof PrintDocument> = {
  title: "@alexgorbatchev/shadcn/components/data-display/PrintDocument",
  component: PrintDocument,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "PrintDocument is what the page prints instead of itself. Mount it anywhere on a page that can be printed: it shows nothing on screen, and `window.print()` or the browser's own print command then prints it alone, always in the light palette on white paper. Build it from `PrintSection`, whose title stays with its content; `PrintEntry`, which a page break never splits; `PrintNote`, a line between two entries; and `PrintLink`, an address written out in full. Mount one document at a time.",
      },
    },
  },
  args: { title: "Conference day", description: "Thu, May 14" },
  argTypes: { children: { control: false } },
  render: (args) => (
    <Stack gap="control" align="start">
      <Text>Three sessions on Thursday.</Text>
      <Button variant="outline" onClick={() => window.print()}>
        <PrinterIcon data-icon="inline-start" />
        Print
      </Button>
      <PrintDocument {...args}>
        <PrintSection title="Morning" description="Hall A">
          <PrintEntry marker="1" lead="9:00 – 10:00 AM" title="Opening talk" trailing="Free">
            <div>12 Harbor Street</div>
            <PrintLink label="Book" href="https://example.com/opening/" />
          </PrintEntry>
          <PrintNote>5 min walk</PrintNote>
          <PrintEntry marker="2" lead="" title="Coffee" />
        </PrintSection>
        <PrintSection title="Later">
          <PrintEntry marker="3" title="Workshop" trailing="$20">
            <PrintLink label="Call" href="tel:+15550100" />
          </PrintEntry>
        </PrintSection>
      </PrintDocument>
    </Stack>
  ),
};
export default meta;
type Story = StoryObj<typeof PrintDocument>;

export const PrintsASchedule: Story = {
  play: async ({ canvasElement }) => {
    const sheet = canvasElement.ownerDocument.querySelector<HTMLElement>("[data-slot=print-document]")!;
    await expect(sheet).not.toBeVisible();
    await expect([...sheet.querySelectorAll("h1, h2, h3")].map((heading) => heading.textContent)).toEqual([
      "Conference day",
      "Morning",
      "Opening talk",
      "Coffee",
      "Later",
      "Workshop",
    ]);
    const links = [...sheet.querySelectorAll("a")];
    await expect(links.map((link) => link.textContent)).toEqual(["example.com/opening", "+15550100"]);
    await expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "https://example.com/opening/",
      "tel:+15550100",
    ]);

    const print = spyOn(window, "print").mockImplementation(() => undefined);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Print" }));
    await expect(print).toHaveBeenCalledOnce();
    print.mockRestore();
  },
};
