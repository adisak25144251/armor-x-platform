"use client";

import {
  useActionState,
} from "react";

import {
  authenticate,
  type LoginState,
} from "./actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [
    state,
    formAction,
    pending,
  ] = useActionState(authenticate, initialState);

  return (
    <form
      action={formAction}
      className="mt-8 space-y-5"
    >
      <div>
        <label
          className="mb-2 block text-sm font-medium"
          htmlFor="email"
        >
          อีเมล
        </label>

        <input
          autoComplete="email"
          className="w-full rounded-xl border px-4 py-3"
          id="email"
          name="email"
          required
          type="email"
        />
      </div>

      <div>
        <label
          className="mb-2 block text-sm font-medium"
          htmlFor="password"
        >
          รหัสผ่าน
        </label>

        <input
          autoComplete="current-password"
          className="w-full rounded-xl border px-4 py-3"
          id="password"
          name="password"
          required
          type="password"
        />
      </div>

      {state.error ? (
        <p
          className="text-sm text-red-700"
          role="alert"
        >
          {state.error}
        </p>
      ) : null}

      <button
        className="w-full rounded-xl bg-black px-4 py-3 font-semibold text-white disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending
          ? "กำลังเข้าสู่ระบบ..."
          : "เข้าสู่ระบบ"}
      </button>
    </form>
  );
}