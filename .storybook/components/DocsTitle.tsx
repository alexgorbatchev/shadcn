import { extractTitle, Title, useOf } from "@storybook/addon-docs/blocks";
import { type ComponentProps, type ReactElement } from "react";

/** Offer line breaks between words while keeping component names intact when copied. */
export function DocsTitle(props: ComponentProps<typeof Title>): ReactElement {
  if (props.children != null || props.of != null) return <Title {...props} />;
  return <ComponentTitle />;
}

function ComponentTitle(): ReactElement {
  const { preparedMeta } = useOf("meta", ["meta"]);
  const name = extractTitle(preparedMeta.title);
  return (
    <Title>
      {name.split(/(?<=[a-z0-9])(?=[A-Z])/).map((word, index) => (
        <span key={index}>
          {index > 0 && <wbr />}
          {word}
        </span>
      ))}
    </Title>
  );
}
