import React from "react";
import type { BadgeAsset } from "@player-ui/reference-assets-plugin";

const backgroundColor = (status: BadgeAsset["status"]) =>
  status === "info" ? "blue" : "red";

/** Badge reference asset renderer */
export const Badge = (props: BadgeAsset) => {
  const label = props.label ?? "";

  return (
    <span
      id={props.id}
      role="status"
      aria-label={label || "Badge"}
      style={{
        alignItems: "center",
        alignSelf: "flex-start",
        backgroundColor: backgroundColor(props.status),
        borderRadius: "4px",
        boxSizing: "border-box",
        color: "white",
        display: "inline-flex",
        height: "24px",
        lineHeight: "20px",
        maxWidth: "100%",
        padding: "2px 4px",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
};
