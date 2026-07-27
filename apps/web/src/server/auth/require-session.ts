import {
  can,
  type ArmorRole,
  type Permission,
} from "@armor-x/auth";
import { redirect } from "next/navigation";

import { auth } from "@/auth";

export interface AppSession {
  user: {
    id: string;
    email: string;
    name: string;
    role: ArmorRole;
    organizationUnitId: string;
  };
}

export async function requireSession(): Promise<AppSession> {
  const session = await auth();

  if (
    !session?.user?.id ||
    !session.user.email ||
    !session.user.name
  ) {
    redirect("/login");
  }

  return {
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role: session.user.role,
      organizationUnitId:
        session.user.organizationUnitId,
    },
  };
}

export async function requirePermission(
  permission: Permission,
): Promise<AppSession> {
  const session = await requireSession();

  if (!can(session.user.role, permission)) {
    redirect("/unauthorized");
  }

  return session;
}