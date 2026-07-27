import "dotenv/config";
import { hash } from "bcryptjs";

import {
  PrismaClient,
  Role,
} from "../generated/client/client";

const db = new PrismaClient();

async function main() {
  const organizationUnit =
    await db.organizationUnit.upsert({
      where: {
        code: "ARMOR-X-HQ",
      },
      update: {},
      create: {
        code: "ARMOR-X-HQ",
        name: "เธจเธนเธเธขเนเธเธฃเธดเธซเธฒเธฃ ARMOR-X",
      },
    });

  const passwordHash = await hash(
    "ArmorX-Dev-Password-2569",
    12,
  );

  await db.user.upsert({
    where: {
      email: "admin@armor-x.local",
    },
    update: {
      name: "ARMOR-X Administrator",
      passwordHash,
      role: Role.SYSTEM_ADMIN,
      organizationUnitId: organizationUnit.id,
      active: true,
    },
    create: {
      email: "admin@armor-x.local",
      name: "ARMOR-X Administrator",
      passwordHash,
      role: Role.SYSTEM_ADMIN,
      organizationUnitId: organizationUnit.id,
      active: true,
    },
  });

  console.log("ARMOR-X development user created.");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });