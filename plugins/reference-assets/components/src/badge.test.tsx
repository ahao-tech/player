import React from "react";
import { describe, expect, test } from "vitest";
import { render } from "@player-tools/dsl";
import { Badge } from ".";

describe("Badge", () => {
  test("serializes badge props", async () => {
    expect(
      (
        await render(<Badge id="badge-info" label="Info" status="info" />)
      ).jsonValue,
    ).toStrictEqual({
      id: "badge-info",
      type: "badge",
      label: "Info",
      status: "info",
    });
  });
});
