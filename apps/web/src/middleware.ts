import NextAuth from "next-auth";

import authConfig from "@/auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/vehicles/:path*",
    "/parts/:path*",
    "/inventory/:path*",
    "/issue-requests/:path*",
    "/presentations/:path*",
    "/audit/:path*",
    "/admin/:path*",
  ],
};