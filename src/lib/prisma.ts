import { PrismaClient } from '@prisma/client'

/** Global cache holder used to preserve the PrismaClient instance across HMR reloads in development. */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

/**
 * Shared singleton {@link PrismaClient} instance.
 *
 * Reuses the cached instance on `globalThis` outside production to prevent
 * exhausting database connections during Next.js hot module replacement.
 */
export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
