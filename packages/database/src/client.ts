import { PrismaClient } from "../generated/client/client.js";

const globalForPrisma = globalThis as unknown as {
  armorXPrisma?: PrismaClient;
};

export const db =
  globalForPrisma.armorXPrisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["warn", "error"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.armorXPrisma = db;
}
