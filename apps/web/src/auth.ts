import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import {
  isArmorRole,
  type ArmorRole,
} from "@armor-x/auth";
import { db } from "@armor-x/database";

import authConfig from "@/auth.config";
import { verifyPassword } from "@/server/auth/password";

const credentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .transform((value) => value.toLowerCase()),

  password: z
    .string()
    .min(1)
    .max(256),
});

export const {
  auth,
  handlers,
  signIn,
  signOut,
} = NextAuth({
  ...authConfig,

  trustHost: true,

  providers: [
    Credentials({
      credentials: {
        email: {
          label: "อีเมล",
          type: "email",
        },

        password: {
          label: "รหัสผ่าน",
          type: "password",
        },
      },

      async authorize(rawCredentials) {
        const parsed =
          credentialsSchema.safeParse(rawCredentials);

        if (!parsed.success) {
          return null;
        }

        const user = await db.user.findUnique({
          where: {
            email: parsed.data.email,
          },

          select: {
            id: true,
            email: true,
            name: true,
            passwordHash: true,
            role: true,
            organizationUnitId: true,
            active: true,
          },
        });

        if (!user?.active) {
          return null;
        }

        const passwordMatches = await verifyPassword(
          parsed.data.password,
          user.passwordHash,
        );

        if (
          !passwordMatches ||
          !isArmorRole(user.role)
        ) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role as ArmorRole,
          organizationUnitId:
            user.organizationUnitId,
        };
      },
    }),
  ],

  callbacks: {
    ...authConfig.callbacks,

    jwt({ token, user }) {
      if (
        user &&
        typeof user.id === "string" &&
        typeof user.organizationUnitId === "string" &&
        isArmorRole(user.role)
      ) {
        token.userId = user.id;
        token.role = user.role;
        token.organizationUnitId =
          user.organizationUnitId;
      }

      return token;
    },

    session({ session, token }) {
      if (
        session.user &&
        typeof token.userId === "string" &&
        typeof token.organizationUnitId === "string" &&
        isArmorRole(token.role)
      ) {
        session.user.id = token.userId;
        session.user.role = token.role;
        session.user.organizationUnitId =
          token.organizationUnitId;
      }

      return session;
    },
  },
});