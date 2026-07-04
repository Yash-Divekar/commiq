// =============================================================================
// CREATE SYSTEM ADMIN USER
// =============================================================================
// Run with: npm run db:seed:admin -- --clerkId=user_xxx --email=admin@example.com
// =============================================================================

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = process.env.POSTGRES_DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

function parseArgs() {
  const args: Record<string, string> = {};
  process.argv.slice(2).forEach((arg) => {
    if (arg.startsWith("--")) {
      const [key, value] = arg.slice(2).split("=");
      if (key && value) {
        args[key] = value;
      }
    }
  });
  return args;
}

async function main() {
  const args = parseArgs();

  if (!args.clerkId || !args.email) {
    console.error("❌ Usage: npm run db:seed:admin -- --clerkId=user_xxx --email=admin@example.com");
    console.error("");
    console.error("Required arguments:");
    console.error("  --clerkId    Your Clerk User ID (e.g., user_2abc123xyz)");
    console.error("  --email      Your email address");
    console.error("");
    console.error("Optional arguments:");
    console.error("  --firstName  First name (default: System)");
    console.error("  --lastName   Last name (default: Admin)");
    process.exit(1);
  }

  const { clerkId, email, firstName = "System", lastName = "Admin" } = args;

  console.log("🔑 Creating System Admin user...\n");

  // Find the System Admin role
  const systemAdminRole = await prisma.systemRole.findUnique({
    where: { name: "System Admin" },
  });

  if (!systemAdminRole) {
    console.error("❌ System Admin role not found. Run 'npm run db:seed' first.");
    process.exit(1);
  }

  // Create or update the system user
  const systemUser = await prisma.systemUser.upsert({
    where: { clerkUserId: clerkId },
    update: {
      email,
      firstName,
      lastName,
      systemRoleId: systemAdminRole.id,
    },
    create: {
      clerkUserId: clerkId,
      email,
      firstName,
      lastName,
      systemRoleId: systemAdminRole.id,
    },
    include: {
      systemRole: true,
    },
  });

  console.log("✅ System Admin user created successfully!\n");
  console.log("─".repeat(50));
  console.log(`   ID:         ${systemUser.id}`);
  console.log(`   Clerk ID:   ${systemUser.clerkUserId}`);
  console.log(`   Email:      ${systemUser.email}`);
  console.log(`   Name:       ${systemUser.firstName} ${systemUser.lastName}`);
  console.log(`   Role:       ${systemUser.systemRole.displayName}`);
  console.log("─".repeat(50));
}

main()
  .catch((e) => {
    console.error("❌ Failed to create System Admin:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
