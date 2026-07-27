import "dotenv/config";
import { afterAll, describe, expect, it } from "vitest";

import { db } from "./client.js";

describe("ARMOR-X database connection", () => {
  afterAll(async () => {
    await db.$disconnect();
  });

  it("connects to PostgreSQL and executes SELECT 1", async () => {
    const result = await db.$queryRaw<Array<{ value: number }>>`
      SELECT 1 AS value
    `;

    expect(result).toEqual([{ value: 1 }]);
  });

  it("uses PostgreSQL 17", async () => {
    const result = await db.$queryRaw<Array<{ version: string }>>`
      SELECT version()
    `;

    expect(result[0]?.version).toContain("PostgreSQL 17");
  });

  it("can read the applied Prisma migration", async () => {
    const result = await db.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(*) AS count
      FROM "_prisma_migrations"
      WHERE finished_at IS NOT NULL
    `;

    expect(Number(result[0]?.count ?? 0n)).toBeGreaterThanOrEqual(1);
  });
});
