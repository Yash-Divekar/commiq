// src/lib/prisma-postgres.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { PrismaClient } from "../generated/prisma/client.js";

const connectionString = process.env.POSTGRES_DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

export const prismaPg = new PrismaClient({
  adapter,
});
