import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import type { Density } from "../../density/types";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "../Bubble";
import { Button } from "../Button";
import { DensityProvider } from "../DensityProvider";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const DENSITIES = ["comfortable", "compact"] satisfies Density[];

type Edges = { previous: DOMRect; content: DOMRect; reactions: DOMRect; next: DOMRect };

const REACTION_SIDES = [
  {
    side: "top",
    clearance: ({ previous, reactions }: Edges) => reactions.top - previous.bottom,
    overlap: ({ content, reactions }: Edges) => reactions.bottom - content.top,
    padding: "paddingTop",
  },
  {
    side: "bottom",
    clearance: ({ reactions, next }: Edges) => next.top - reactions.bottom,
    overlap: ({ content, reactions }: Edges) => content.bottom - reactions.top,
    padding: "paddingBottom",
  },
] as const;

// Reactions straddle the content edge by exactly the content's padding, so they never cover its text in any density,
// and the part hanging outside the content must occupy layout space so a default BubbleGroup keeps its gap between the
// reactions and the neighbouring bubble.
test("bubble reactions keep the group gap to neighbouring bubbles", async () => {
  for (const density of DENSITIES) {
    for (const { side, clearance, overlap, padding } of REACTION_SIDES) {
      const screen = await render(
        <ThemeProvider forcedTheme="light">
          <DensityProvider density={density}>
            <BubbleGroup data-testid="group" className="w-80">
              <Bubble>
                <BubbleContent data-testid="previous">Previous reply</BubbleContent>
              </Bubble>
              <Bubble>
                <BubbleContent data-testid="content">The review is ready.</BubbleContent>
                <BubbleReactions data-testid="reactions" side={side}>
                  <Button size="xs" variant="secondary">
                    Like review
                  </Button>
                </BubbleReactions>
              </Bubble>
              <Bubble>
                <BubbleContent data-testid="next">Next reply</BubbleContent>
              </Bubble>
            </BubbleGroup>
          </DensityProvider>
        </ThemeProvider>,
      );
      const rect = (testId: string) => screen.getByTestId(testId).element().getBoundingClientRect();
      const edges: Edges = {
        previous: rect("previous"),
        content: rect("content"),
        reactions: rect("reactions"),
        next: rect("next"),
      };
      const groupGap = Number.parseFloat(getComputedStyle(screen.getByTestId("group").element()).rowGap);

      expect({ density, side, clearance: clearance(edges) }).toEqual({ density, side, clearance: groupGap });
      const contentPadding = Number.parseFloat(getComputedStyle(screen.getByTestId("content").element())[padding]);
      expect({ density, side, overlap: overlap(edges) }).toEqual({ density, side, overlap: contentPadding });
      await screen.unmount();
    }
  }
});
