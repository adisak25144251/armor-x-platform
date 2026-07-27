import { redirect } from "next/navigation";

import { auth } from "@/auth";

import { LoginForm } from "./login-form";

export default async function LoginPage() {
  const session = await auth();

  if (session?.user?.email) {
  redirect("/dashboard");
}

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em]">
        Secure Operations Platform
      </p>

      <h1 className="mt-4 text-4xl font-black">
        ARMOR-X Login
      </h1>

      <p className="mt-3 text-sm text-neutral-600">
        เธชเธณเธซเธฃเธฑเธเน€เธเนเธฒเธซเธเนเธฒเธ—เธตเนเธ—เธตเนเนเธ”เนเธฃเธฑเธเธญเธเธธเธเธฒเธ•เน€เธ—เนเธฒเธเธฑเนเธ
      </p>

      <LoginForm />
    </main>
  );
}