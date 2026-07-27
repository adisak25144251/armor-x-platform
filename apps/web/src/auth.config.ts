import type { NextAuthConfig } from "next-auth";

const authConfig = {
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
  },

  callbacks: {
    authorized({ auth, request }) {
      const isAuthenticated = Boolean(auth?.user?.email);
      const pathname = request.nextUrl.pathname;

      const isProtectedRoute = [
        "/dashboard",
        "/vehicles",
        "/parts",
        "/inventory",
        "/issue-requests",
        "/presentations",
        "/audit",
        "/admin",
      ].some(
        (route) =>
          pathname === route ||
          pathname.startsWith(`${route}/`),
      );

      if (isProtectedRoute) {
        return isAuthenticated;
      }

      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;

export default authConfig;