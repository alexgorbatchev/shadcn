import { addons } from "storybook/manager-api";

addons.setConfig({
  layoutCustomisations: {
    showPanel: ({ index, storyId }, visible) => (index?.[storyId]?.tags.includes("landing") ? false : visible),
  },
});
