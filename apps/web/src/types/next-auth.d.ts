import type { DefaultSession } from "next-auth";
import type { ArmorRole } from "@armor-x/auth";

declare module "next-auth" {
  interface User {
    role: ArmorRole;
    organizationUnitId: string;
  }

  interface Session {
    user: {
      id: string;
      role: ArmorRole;
      organizationUnitId: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId: string;
    role: ArmorRole;
    organizationUnitId: string;
  }
}
export {};

