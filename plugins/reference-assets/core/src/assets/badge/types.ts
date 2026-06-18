import type { Asset } from "@player-ui/player";

export type BadgeStatus = "info" | "error";

export interface BadgeAsset extends Asset<"badge"> {
  /** Text to show in the badge */
  label?: string;

  /** Determines the badge color */
  status?: BadgeStatus;
}
