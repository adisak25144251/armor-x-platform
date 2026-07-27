export const armorRoles = [
  "SYSTEM_ADMIN",
  "FLEET_MANAGER",
  "WAREHOUSE_OFFICER",
  "MAINTENANCE_OFFICER",
  "COMMAND_VIEWER",
  "AUDITOR",
] as const;

export type ArmorRole = (typeof armorRoles)[number];

export const permissions = [
  "fleet.read",
  "parts.read",
  "inventory.read",
  "issue.create",
  "issue.process",
  "audit.read",
  "presentation.read",
  "admin.manage",
] as const;

export type Permission = (typeof permissions)[number];

const rolePermissions: Readonly<Record<ArmorRole, readonly Permission[]>> = {
  SYSTEM_ADMIN: permissions,

  FLEET_MANAGER: [
    "fleet.read",
    "parts.read",
    "inventory.read",
    "issue.create",
    "presentation.read",
  ],

  WAREHOUSE_OFFICER: [
    "fleet.read",
    "parts.read",
    "inventory.read",
    "issue.create",
    "issue.process",
  ],

  MAINTENANCE_OFFICER: [
    "fleet.read",
    "parts.read",
    "inventory.read",
    "issue.create",
    "presentation.read",
  ],

  COMMAND_VIEWER: [
    "fleet.read",
    "parts.read",
    "inventory.read",
    "presentation.read",
  ],

  AUDITOR: [
    "fleet.read",
    "parts.read",
    "inventory.read",
    "audit.read",
    "presentation.read",
  ],
};

export function isArmorRole(value: unknown): value is ArmorRole {
  return (
    typeof value === "string" &&
    (armorRoles as readonly string[]).includes(value)
  );
}

export function permissionsForRole(role: ArmorRole): Permission[] {
  return [...rolePermissions[role]];
}

export function can(
  role: ArmorRole,
  permission: Permission,
): boolean {
  return rolePermissions[role].includes(permission);
}