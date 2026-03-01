import { PrismaClient } from "@prisma/client";
import { hasDatabase } from "@/lib/env";

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

const client = hasDatabase ? global.__prisma ?? new PrismaClient() : undefined;

if (process.env.NODE_ENV !== "production" && client) global.__prisma = client;

export const prisma = client as PrismaClient;
