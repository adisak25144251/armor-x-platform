import { requirePermission } from "@/server/auth/require-session";

import { LogoutButton } from "./logout-button";

export default async function DashboardPage() {
  const session = await requirePermission("fleet.read");

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <p className="text-sm uppercase tracking-[0.2em]">
        Authenticated Workspace
      </p>

      <h1 className="mt-3 text-4xl font-black">
        Fleet Dashboard
      </h1>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-4">
          <dt className="text-sm text-neutral-500">
            ผู้ใช้งาน
          </dt>
          <dd className="mt-1 font-semibold">
            {session.user.name}
          </dd>
        </div>

        <div className="rounded-xl border p-4">
          <dt className="text-sm text-neutral-500">
            บทบาท
          </dt>
          <dd className="mt-1 font-semibold">
            {session.user.role}
          </dd>
        </div>

        <div className="rounded-xl border p-4">
          <dt className="text-sm text-neutral-500">
            หน่วย
          </dt>
          <dd className="mt-1 break-all font-semibold">
            {session.user.organizationUnitId}
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        <LogoutButton />
      </div>
    </main>
  );
}