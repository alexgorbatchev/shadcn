import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { DescriptionDetails, DescriptionList, DescriptionListItem, DescriptionTerm } from "./DescriptionList.js";
import { Heading, type HeadingLevel } from "./Heading.js";
import { Stack } from "./Stack.js";

interface UsageLimitPanelProps extends IDensityProps {
  title: string;
  level?: HeadingLevel;
  status?: ReactNode;
  meter?: ReactNode;
  facts?: readonly { label: string; value: ReactNode }[];
}

/** A usage limit's heading, current outlook, meter, and readings. The caller supplies the figures and wording. */
function UsageLimitPanel({ title, level = 3, status, meter, facts, density }: UsageLimitPanelProps): ReactElement {
  return (
    <Stack gap="control" density={density}>
      <Heading level={level} size="base">
        {title}
      </Heading>
      {status}
      {meter}
      {facts && facts.length > 0 && (
        <DescriptionList orientation="horizontal">
          {facts.map(({ label, value }) => (
            <DescriptionListItem key={label}>
              <DescriptionTerm>{label}</DescriptionTerm>
              <DescriptionDetails>{value}</DescriptionDetails>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      )}
    </Stack>
  );
}

export { UsageLimitPanel };
export type { UsageLimitPanelProps };
