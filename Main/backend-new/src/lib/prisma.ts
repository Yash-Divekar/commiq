/**
 * Prisma Client Instance
 * ======================
 * Singleton Prisma client for database operations using pg adapter
 */

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { PrismaClient } from "../generated/prisma/client.js";

const connectionString = process.env.POSTGRES_DATABASE_URL!;

// Create singleton instance
const prismaClientSingleton = () => {
    const pool = new pg.Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    return new PrismaClient({ adapter });
};

// Global declaration
declare global {
    var __prisma: PrismaClient | undefined;
}

// Singleton pattern
const prisma = globalThis.__prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== 'production') {
    globalThis.__prisma = prisma;
}

export default prisma;
