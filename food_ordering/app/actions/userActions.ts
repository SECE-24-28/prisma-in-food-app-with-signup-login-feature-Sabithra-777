"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

/* =========================
   SIGNUP
========================= */

export async function signupUser(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const existing = await prisma.users.findUnique({ where: { username } });
  if (existing) return { error: "Username already exists" };

  const hashed = await bcrypt.hash(password, 10);
  await prisma.users.create({ data: { username, password: hashed } });

  return { success: true };
}

/* =========================
   LOGIN
========================= */

export async function loginUser(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const user = await prisma.users.findUnique({ where: { username } });
  if (!user) return { error: "Invalid username or password" };

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return { error: "Invalid username or password" };

  return { success: true, username: user.username };
}
