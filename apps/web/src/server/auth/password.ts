import { compare, hash } from "bcryptjs";

const BCRYPT_COST = 12;

export async function hashPassword(
  plainTextPassword: string,
): Promise<string> {
  if (plainTextPassword.length < 12) {
    throw new Error("PASSWORD_TOO_SHORT");
  }

  return hash(plainTextPassword, BCRYPT_COST);
}

export async function verifyPassword(
  plainTextPassword: string,
  passwordHash: string,
): Promise<boolean> {
  return compare(plainTextPassword, passwordHash);
}