"use client";

import { signOut } from "next-auth/react";

export function LogoutButton() {
  return (
    <button
      className="rounded-xl border px-4 py-2 text-sm font-semibold"
      onClick={() =>
        signOut({
          callbackUrl: "/login",
        })
      }
      type="button"
    >
      ออกจากระบบ
    </button>
  );
}