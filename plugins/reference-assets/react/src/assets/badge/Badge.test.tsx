import React from "react";
import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";

describe("Badge", () => {
  test("renders the info status with Android-matched dimensions and accessibility", () => {
    render(<Badge id="badge-info" type="badge" label="Info" status="info" />);

    const badge = screen.getByRole("status", { name: "Info" });

    expect(badge.id).toBe("badge-info");
    expect(badge.textContent).toBe("Info");
    expect(badge.style.height).toBe("24px");
    expect(badge.style.alignSelf).toBe("flex-start");
    expect(badge.style.padding).toBe("2px 4px");
    expect(badge.style.borderRadius).toBe("4px");
    expect(badge.style.color).toBe("white");
    expect(badge.style.backgroundColor).toBe("blue");
  });

  test("renders the error status with Android-matched dimensions", () => {
    render(
      <Badge id="badge-error" type="badge" label="Error" status="error" />,
    );

    const badge = screen.getByRole("status", { name: "Error" });

    expect(badge.textContent).toBe("Error");
    expect(badge.style.height).toBe("24px");
    expect(badge.style.alignSelf).toBe("flex-start");
    expect(badge.style.padding).toBe("2px 4px");
    expect(badge.style.borderRadius).toBe("4px");
    expect(badge.style.color).toBe("white");
    expect(badge.style.backgroundColor).toBe("red");
  });

  test("renders an empty optional label deterministically", () => {
    render(<Badge id="badge-empty" type="badge" status="info" />);

    const badge = screen.getByRole("status");

    expect(badge.id).toBe("badge-empty");
    expect(badge.textContent).toBe("");
    expect(badge.getAttribute("aria-label")).toBe("Badge");
  });

  test("falls back to error styling for missing or unexpected status values", () => {
    const { rerender } = render(
      <Badge id="badge-missing" type="badge" label="Missing" />,
    );

    expect(screen.getByRole("status").style.backgroundColor).toBe("red");

    rerender(
      <Badge
        id="badge-unexpected"
        type="badge"
        label="Unexpected"
        status={"warning" as "info"}
      />,
    );

    expect(screen.getByRole("status").style.backgroundColor).toBe("red");
  });
});
