import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Vercel Functions should use Prisma Postgres' pooled endpoint. Keep the
// direct DATABASE_URL as a safe fallback for local development and migrations.
const runtimeDatabaseUrl =
  process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL;

if (!runtimeDatabaseUrl) {
  throw new Error("DATABASE_URL or DATABASE_URL_POOLED must be configured");
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: { db: { url: runtimeDatabaseUrl } },
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
