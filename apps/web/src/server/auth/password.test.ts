import { describe, expect, it } from "vitest";

import {
  hashPassword,
  verifyPassword,
} from "./password";

describe("password security", () => {
  it("hashes and verifies a valid password", async () => {
    const password = "ArmorX-Dev-Password-2569";
    const passwordHash = await hashPassword(password);

    expect(passwordHash).not.toBe(password);
    expect(await verifyPassword(password, passwordHash)).toBe(true);
  });

  it("rejects an incorrect password", async () => {
    const passwordHash = await hashPassword(
      "ArmorX-Dev-Password-2569",
    );

    expect(
      await verifyPassword("incorrect-password", passwordHash),
    ).toBe(false);
  });

  it("rejects short passwords", async () => {
    await expect(hashPassword("short")).rejects.toThrow(
      "PASSWORD_TOO_SHORT",
    );
  });
});