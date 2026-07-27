import { describe, expect, it } from "vitest";

import {
  can,
  permissionsForRole,
  type ArmorRole,
  type Permission,
} from "./permissions";

describe("ARMOR-X permission matrix", () => {
  it("grants all permissions to system administrators", () => {
    const permissions: Permission[] = [
      "fleet.read",
      "parts.read",
      "inventory.read",
      "issue.create",
      "issue.process",
      "audit.read",
      "presentation.read",
      "admin.manage",
    ];

    for (const permission of permissions) {
      expect(can("SYSTEM_ADMIN", permission)).toBe(true);
    }
  });

  it("allows fleet managers to read fleet information", () => {
    expect(can("FLEET_MANAGER", "fleet.read")).toBe(true);
    expect(can("FLEET_MANAGER", "parts.read")).toBe(true);
    expect(can("FLEET_MANAGER", "presentation.read")).toBe(true);
  });

  it("does not allow fleet managers to administer users", () => {
    expect(can("FLEET_MANAGER", "admin.manage")).toBe(false);
  });

  it("allows warehouse officers to process issue requests", () => {
    expect(can("WAREHOUSE_OFFICER", "inventory.read")).toBe(true);
    expect(can("WAREHOUSE_OFFICER", "issue.process")).toBe(true);
  });

  it("keeps command viewers read-only", () => {
    expect(can("COMMAND_VIEWER", "fleet.read")).toBe(true);
    expect(can("COMMAND_VIEWER", "presentation.read")).toBe(true);

    expect(can("COMMAND_VIEWER", "issue.create")).toBe(false);
    expect(can("COMMAND_VIEWER", "issue.process")).toBe(false);
    expect(can("COMMAND_VIEWER", "admin.manage")).toBe(false);
  });

  it("limits auditors to audit and supporting read access", () => {
    expect(can("AUDITOR", "audit.read")).toBe(true);
    expect(can("AUDITOR", "fleet.read")).toBe(true);
    expect(can("AUDITOR", "issue.create")).toBe(false);
  });

  it("returns immutable permission copies", () => {
    const first = permissionsForRole("FLEET_MANAGER");
    const second = permissionsForRole("FLEET_MANAGER");

    expect(first).not.toBe(second);
    expect(first).toEqual(second);
  });

  it.each<ArmorRole>([
    "SYSTEM_ADMIN",
    "FLEET_MANAGER",
    "WAREHOUSE_OFFICER",
    "MAINTENANCE_OFFICER",
    "COMMAND_VIEWER",
    "AUDITOR",
  ])("defines permissions for %s", (role) => {
    expect(permissionsForRole(role).length).toBeGreaterThan(0);
  });
});