import type { Meta } from "@storybook/react-webpack5";
import { createDSLStory } from "@player-ui/storybook";
import { Badge } from "@player-ui/reference-assets-plugin-react";

const meta: Meta<typeof Badge> = {
  title: "Reference Assets/Badge",
  component: Badge,
  parameters: {
    assetDocs: ["BadgeAsset"],
  },
};

export default meta;

export const Basic = createDSLStory(
  () => import("!!raw-loader!@player-ui/mocks/badge/badge-basic.tsx"),
);
