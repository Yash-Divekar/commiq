// =============================================================================
// DATABASE SEED SCRIPT
// =============================================================================
// Run with: npm run db:seed
// =============================================================================

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { PrismaClient, PermissionScope } from "../src/generated/prisma/client.js";

const connectionString = process.env.POSTGRES_DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...\n");

  // =========================================================================
  // 1. CREATE SYSTEM PERMISSIONS
  // =========================================================================
  console.log("Creating system permissions...");

  const systemPermissions = [
    // Organisation Management
    { name: "organisation:create", displayName: "Create Organisations", description: "Create new organisations", scope: PermissionScope.SYSTEM, module: "organisations" },
    { name: "organisation:read", displayName: "View Organisations", description: "View all organisations", scope: PermissionScope.SYSTEM, module: "organisations" },
    { name: "organisation:update", displayName: "Update Organisations", description: "Update any organisation", scope: PermissionScope.SYSTEM, module: "organisations" },
    { name: "organisation:delete", displayName: "Delete Organisations", description: "Delete any organisation", scope: PermissionScope.SYSTEM, module: "organisations" },

    // User Management (System-wide)
    { name: "user:read:all", displayName: "View All Users", description: "View all users across organisations", scope: PermissionScope.SYSTEM, module: "users" },
    { name: "user:update:all", displayName: "Update All Users", description: "Update any user", scope: PermissionScope.SYSTEM, module: "users" },
    { name: "user:delete:all", displayName: "Delete All Users", description: "Delete any user", scope: PermissionScope.SYSTEM, module: "users" },

    // Subscription Management
    { name: "subscription:create", displayName: "Create Subscriptions", description: "Create subscriptions", scope: PermissionScope.SYSTEM, module: "subscriptions" },
    { name: "subscription:read", displayName: "View Subscriptions", description: "View all subscriptions", scope: PermissionScope.SYSTEM, module: "subscriptions" },
    { name: "subscription:update", displayName: "Update Subscriptions", description: "Update subscriptions", scope: PermissionScope.SYSTEM, module: "subscriptions" },
    { name: "subscription:cancel", displayName: "Cancel Subscriptions", description: "Cancel subscriptions", scope: PermissionScope.SYSTEM, module: "subscriptions" },

    // Plan Management
    { name: "plan:create", displayName: "Create Plans", description: "Create subscription plans", scope: PermissionScope.SYSTEM, module: "plans" },
    { name: "plan:read", displayName: "View Plans", description: "View subscription plans", scope: PermissionScope.SYSTEM, module: "plans" },
    { name: "plan:update", displayName: "Update Plans", description: "Update subscription plans", scope: PermissionScope.SYSTEM, module: "plans" },
    { name: "plan:delete", displayName: "Delete Plans", description: "Delete subscription plans", scope: PermissionScope.SYSTEM, module: "plans" },

    // Transaction Management
    { name: "transaction:read", displayName: "View Transactions", description: "View all transactions", scope: PermissionScope.SYSTEM, module: "transactions" },
    { name: "transaction:refund", displayName: "Process Refunds", description: "Process refunds", scope: PermissionScope.SYSTEM, module: "transactions" },

    // System Settings
    { name: "system:settings", displayName: "System Settings", description: "Manage system settings", scope: PermissionScope.SYSTEM, module: "system" },
    { name: "system:audit", displayName: "View Audit Logs", description: "View audit logs", scope: PermissionScope.SYSTEM, module: "system" },
  ];

  for (const perm of systemPermissions) {
    await prisma.permission.upsert({
      where: { name: perm.name },
      update: perm,
      create: perm,
    });
  }
  console.log(`✅ Created ${systemPermissions.length} system permissions\n`);

  // =========================================================================
  // 2. CREATE ORGANISATION-LEVEL PERMISSIONS
  // =========================================================================
  console.log("Creating organisation permissions...");

  const orgPermissions = [
    // Team Management
    { name: "team:invite", displayName: "Invite Team Members", description: "Invite users to organisation", scope: PermissionScope.ORGANISATION, module: "team" },
    { name: "team:read", displayName: "View Team", description: "View team members", scope: PermissionScope.ORGANISATION, module: "team" },
    { name: "team:update", displayName: "Update Team", description: "Update team member details", scope: PermissionScope.ORGANISATION, module: "team" },
    { name: "team:remove", displayName: "Remove Team Members", description: "Remove team members", scope: PermissionScope.ORGANISATION, module: "team" },

    // Role Management
    { name: "role:create", displayName: "Create Roles", description: "Create custom roles", scope: PermissionScope.ORGANISATION, module: "roles" },
    { name: "role:read", displayName: "View Roles", description: "View roles", scope: PermissionScope.ORGANISATION, module: "roles" },
    { name: "role:update", displayName: "Update Roles", description: "Update roles", scope: PermissionScope.ORGANISATION, module: "roles" },
    { name: "role:delete", displayName: "Delete Roles", description: "Delete roles", scope: PermissionScope.ORGANISATION, module: "roles" },
    { name: "role:assign", displayName: "Assign Roles", description: "Assign roles to users", scope: PermissionScope.ORGANISATION, module: "roles" },

    // Organisation Settings
    { name: "org:settings", displayName: "Organisation Settings", description: "Manage organisation settings", scope: PermissionScope.ORGANISATION, module: "settings" },
    { name: "org:billing", displayName: "Billing Management", description: "View and manage billing", scope: PermissionScope.ORGANISATION, module: "billing" },
    { name: "org:bank", displayName: "Bank Details", description: "Manage bank details", scope: PermissionScope.ORGANISATION, module: "billing" },

    // Communication Features (CommIQ specific)
    { name: "campaign:create", displayName: "Create Campaigns", description: "Create communication campaigns", scope: PermissionScope.ORGANISATION, module: "campaigns" },
    { name: "campaign:read", displayName: "View Campaigns", description: "View campaigns", scope: PermissionScope.ORGANISATION, module: "campaigns" },
    { name: "campaign:update", displayName: "Update Campaigns", description: "Update campaigns", scope: PermissionScope.ORGANISATION, module: "campaigns" },
    { name: "campaign:delete", displayName: "Delete Campaigns", description: "Delete campaigns", scope: PermissionScope.ORGANISATION, module: "campaigns" },
    { name: "campaign:send", displayName: "Send Campaigns", description: "Send/execute campaigns", scope: PermissionScope.ORGANISATION, module: "campaigns" },

    { name: "template:create", displayName: "Create Templates", description: "Create message templates", scope: PermissionScope.ORGANISATION, module: "templates" },
    { name: "template:read", displayName: "View Templates", description: "View templates", scope: PermissionScope.ORGANISATION, module: "templates" },
    { name: "template:update", displayName: "Update Templates", description: "Update templates", scope: PermissionScope.ORGANISATION, module: "templates" },
    { name: "template:delete", displayName: "Delete Templates", description: "Delete templates", scope: PermissionScope.ORGANISATION, module: "templates" },

    { name: "contact:create", displayName: "Create Contacts", description: "Add contacts", scope: PermissionScope.ORGANISATION, module: "contacts" },
    { name: "contact:read", displayName: "View Contacts", description: "View contacts", scope: PermissionScope.ORGANISATION, module: "contacts" },
    { name: "contact:update", displayName: "Update Contacts", description: "Update contacts", scope: PermissionScope.ORGANISATION, module: "contacts" },
    { name: "contact:delete", displayName: "Delete Contacts", description: "Delete contacts", scope: PermissionScope.ORGANISATION, module: "contacts" },
    { name: "contact:import", displayName: "Import Contacts", description: "Import contacts", scope: PermissionScope.ORGANISATION, module: "contacts" },
    { name: "contact:export", displayName: "Export Contacts", description: "Export contacts", scope: PermissionScope.ORGANISATION, module: "contacts" },

    { name: "analytics:read", displayName: "View Analytics", description: "View analytics and reports", scope: PermissionScope.ORGANISATION, module: "analytics" },
    { name: "analytics:export", displayName: "Export Analytics", description: "Export analytics data", scope: PermissionScope.ORGANISATION, module: "analytics" },
  ];

  for (const perm of orgPermissions) {
    await prisma.permission.upsert({
      where: { name: perm.name },
      update: perm,
      create: perm,
    });
  }
  console.log(`✅ Created ${orgPermissions.length} organisation permissions\n`);

  // =========================================================================
  // 3. CREATE SYSTEM ADMIN ROLE
  // =========================================================================
  console.log("Creating System Admin role...");

  const systemAdminRole = await prisma.systemRole.upsert({
    where: { name: "System Admin" },
    update: {
      displayName: "System Administrator",
      description: "Full system access - CommIQ staff only",
      level: 1,
    },
    create: {
      name: "System Admin",
      displayName: "System Administrator",
      description: "Full system access - CommIQ staff only",
      level: 1,
    },
  });

  // Create additional system roles
  const systemSupportRole = await prisma.systemRole.upsert({
    where: { name: "System Support" },
    update: {
      displayName: "System Support",
      description: "Support staff with read access",
      level: 10,
    },
    create: {
      name: "System Support",
      displayName: "System Support",
      description: "Support staff with read access",
      level: 10,
    },
  });

  // Assign ALL system permissions to System Admin
  const allSystemPerms = await prisma.permission.findMany({
    where: { scope: PermissionScope.SYSTEM },
  });

  for (const perm of allSystemPerms) {
    await prisma.systemRolePermission.upsert({
      where: {
        systemRoleId_permissionId: {
          systemRoleId: systemAdminRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        systemRoleId: systemAdminRole.id,
        permissionId: perm.id,
      },
    });
  }

  // Assign read-only permissions to System Support
  const readPerms = allSystemPerms.filter((p) => p.name.includes(":read"));
  for (const perm of readPerms) {
    await prisma.systemRolePermission.upsert({
      where: {
        systemRoleId_permissionId: {
          systemRoleId: systemSupportRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        systemRoleId: systemSupportRole.id,
        permissionId: perm.id,
      },
    });
  }

  console.log(`✅ Created System Admin role with ${allSystemPerms.length} permissions`);
  console.log(`✅ Created System Support role with ${readPerms.length} permissions\n`);

  // =========================================================================
  // 4. CREATE PREDEFINED ORGANISATION ROLES
  // =========================================================================
  console.log("Creating predefined organisation roles...");

  const predefinedRoles = [
    {
      name: "Owner",
      displayName: "Owner",
      description: "Full access to organisation",
      level: 1,
      isSystem: true,
      permissions: orgPermissions.map((p) => p.name),
    },
    {
      name: "Admin",
      displayName: "Administrator",
      description: "Administrative access",
      level: 2,
      isSystem: true,
      permissions: orgPermissions
        .filter((p) => !p.name.includes("org:billing") && !p.name.includes("org:bank"))
        .map((p) => p.name),
    },
    {
      name: "Manager",
      displayName: "Manager",
      description: "Team and campaign management",
      level: 5,
      isSystem: true,
      permissions: [
        "team:read",
        "role:read",
        "campaign:create",
        "campaign:read",
        "campaign:update",
        "campaign:send",
        "template:read",
        "contact:read",
        "contact:create",
        "contact:update",
        "analytics:read",
      ],
    },
    {
      name: "Member",
      displayName: "Member",
      description: "Basic access",
      level: 10,
      isSystem: true,
      permissions: [
        "team:read",
        "campaign:read",
        "template:read",
        "contact:read",
        "analytics:read",
      ],
    },
  ];

  for (const roleData of predefinedRoles) {
    // For global system roles, organisationId is null
    const existingRole = await prisma.role.findFirst({
      where: {
        name: roleData.name,
        organisationId: null,
        isSystem: true,
      },
    });

    let role;
    if (existingRole) {
      role = await prisma.role.update({
        where: { id: existingRole.id },
        data: {
          displayName: roleData.displayName,
          description: roleData.description,
          level: roleData.level,
          isSystem: roleData.isSystem,
        },
      });
    } else {
      role = await prisma.role.create({
        data: {
          name: roleData.name,
          displayName: roleData.displayName,
          description: roleData.description,
          level: roleData.level,
          isSystem: roleData.isSystem,
          organisationId: null,
        },
      });
    }

    // Assign permissions
    for (const permName of roleData.permissions) {
      const perm = await prisma.permission.findUnique({ where: { name: permName } });
      if (perm) {
        await prisma.rolePermission.upsert({
          where: {
            roleId_permissionId: {
              roleId: role.id,
              permissionId: perm.id,
            },
          },
          update: {},
          create: {
            roleId: role.id,
            permissionId: perm.id,
          },
        });
      }
    }
    console.log(`  ✅ ${roleData.displayName} role created`);
  }

  // =========================================================================
  // 5. CREATE SUBSCRIPTION PLANS
  // =========================================================================
  console.log("\nCreating subscription plans...");

  const plans = [
    {
      name: "Free",
      displayName: "Free Plan",
      description: "Get started with basic features",
      priceMonthly: 0,
      priceYearly: 0,
      currency: "INR",
      features: {
        maxUsers: 2,
        maxContacts: 500,
        maxCampaignsPerMonth: 5,
        maxMessagesPerMonth: 1000,
        features: ["Basic templates", "Email support"],
      },
      limits: {
        users: 2,
        contacts: 500,
        campaigns: 5,
        messages: 1000,
      },
      isActive: true,
      sortOrder: 1,
    },
    {
      name: "Starter",
      displayName: "Starter Plan",
      description: "For small teams getting started",
      priceMonthly: 999,
      priceYearly: 9990,
      currency: "INR",
      features: {
        maxUsers: 5,
        maxContacts: 5000,
        maxCampaignsPerMonth: 50,
        maxMessagesPerMonth: 10000,
        features: ["All templates", "Priority support", "Analytics"],
      },
      limits: {
        users: 5,
        contacts: 5000,
        campaigns: 50,
        messages: 10000,
      },
      isActive: true,
      sortOrder: 2,
    },
    {
      name: "Professional",
      displayName: "Professional Plan",
      description: "For growing businesses",
      priceMonthly: 2999,
      priceYearly: 29990,
      currency: "INR",
      features: {
        maxUsers: 20,
        maxContacts: 25000,
        maxCampaignsPerMonth: 200,
        maxMessagesPerMonth: 50000,
        features: ["Custom templates", "API access", "Advanced analytics", "Dedicated support"],
      },
      limits: {
        users: 20,
        contacts: 25000,
        campaigns: 200,
        messages: 50000,
      },
      isActive: true,
      sortOrder: 3,
    },
    {
      name: "Enterprise",
      displayName: "Enterprise Plan",
      description: "For large organisations",
      priceMonthly: 9999,
      priceYearly: 99990,
      currency: "INR",
      features: {
        maxUsers: -1,
        maxContacts: -1,
        maxCampaignsPerMonth: -1,
        maxMessagesPerMonth: -1,
        features: ["Everything in Pro", "Custom integrations", "SLA", "Account manager"],
      },
      limits: {
        users: -1,
        contacts: -1,
        campaigns: -1,
        messages: -1,
      },
      isActive: true,
      sortOrder: 4,
    },
  ];

  for (const plan of plans) {
    await prisma.subscriptionPlan.upsert({
      where: { name: plan.name },
      update: plan,
      create: plan,
    });
    console.log(`  ✅ ${plan.displayName} created`);
  }

  // =========================================================================
  // 6. SEED COMMIQ ORGANISATION + ADMIN USER
  // =========================================================================
  console.log("\nSeeding CommIQ organisation and admin user...");

  const COMMIQ_CLERK_ORG_ID = "org_34bWIEuBk3lGeiuNQNq10vBLL8u";
  const COMMIQ_ADMIN_EMAIL = "ishaanyeole123@gmail.com";
  const COMMIQ_ADMIN_CLERK_ID = process.env.COMMIQ_ADMIN_CLERK_ID ?? "user_REPLACE_WITH_COMMIQ_ADMIN";

  const commiqOrganisation = await prisma.organisation.upsert({
    where: { clerkOrganisationId: COMMIQ_CLERK_ORG_ID },
    update: {
      organisationName: "CommIQ",
      metadata: {
        seeded: true,
        updatedAt: new Date().toISOString(),
      },
      contactInfo: {
        email: "support@commiq.com",
      },
    },
    create: {
      organisationName: "CommIQ",
      clerkOrganisationId: COMMIQ_CLERK_ORG_ID,
      contactInfo: {
        email: "support@commiq.com",
      },
      metadata: {
        seeded: true,
        createdAt: new Date().toISOString(),
      },
    },
  });

  console.log(`  ✅ Organisation ready: ${commiqOrganisation.organisationName}`);

  if (COMMIQ_ADMIN_CLERK_ID === "user_REPLACE_WITH_COMMIQ_ADMIN") {
    console.log("  ⚠️  Set COMMIQ_ADMIN_CLERK_ID env var to seed the CommIQ admin user");
  } else {
    const commiqOwnerRole = await prisma.role.upsert({
      where: {
        name_organisationId: {
          name: "Owner",
          organisationId: commiqOrganisation.id,
        },
      },
      update: {
        description: "Owner role for CommIQ organisation",
      },
      create: {
        name: "Owner",
        displayName: "Owner",
        description: "Owner role for CommIQ organisation",
        level: 1,
        organisationId: commiqOrganisation.id,
      },
    });

    for (const permName of orgPermissions.map((p) => p.name)) {
      const perm = await prisma.permission.findUnique({ where: { name: permName } });
      if (!perm) continue;
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: commiqOwnerRole.id,
            permissionId: perm.id,
          },
        },
        update: {},
        create: {
          roleId: commiqOwnerRole.id,
          permissionId: perm.id,
        },
      });
    }

    const commiqAdminUser = await prisma.user.upsert({
      where: { clerkUserId: COMMIQ_ADMIN_CLERK_ID },
      update: {
        email: COMMIQ_ADMIN_EMAIL,
        organisationId: commiqOrganisation.id,
        authProvider: "google",
        authIdentities: [
          {
            provider: "google",
            email: COMMIQ_ADMIN_EMAIL,
          },
        ],
      },
      create: {
        clerkUserId: COMMIQ_ADMIN_CLERK_ID,
        email: COMMIQ_ADMIN_EMAIL,
        organisationId: commiqOrganisation.id,
        authProvider: "google",
        authIdentities: [
          {
            provider: "google",
            email: COMMIQ_ADMIN_EMAIL,
          },
        ],
      },
    });

    await prisma.userRole.upsert({
      where: {
        userId_roleId: {
          userId: commiqAdminUser.id,
          roleId: commiqOwnerRole.id,
        },
      },
      update: {
        isPrimary: true,
      },
      create: {
        userId: commiqAdminUser.id,
        roleId: commiqOwnerRole.id,
        isPrimary: true,
      },
    });

    console.log(`  ✅ CommIQ admin user seeded for ${COMMIQ_ADMIN_EMAIL}`);
  }

  // =========================================================================
  // 7. CREATE SYSTEM ADMIN USER (Update with your Clerk User ID)
  // =========================================================================
  console.log("\n📝 System Admin User Setup:");
  console.log("─".repeat(50));
  console.log("To create your System Admin user, run:");
  console.log("");
  console.log("  npm run db:seed:admin -- --clerkId=YOUR_CLERK_USER_ID --email=YOUR_EMAIL");
  console.log("");
  console.log("Or manually insert into the database:");
  console.log(`
  INSERT INTO "SystemUser" (id, "clerkUserId", email, "firstName", "lastName", "systemRoleId", "createdAt", "updatedAt")
  VALUES (gen_random_uuid(), 'user_xxxxx', 'admin@commiq.com', 'System', 'Admin', '${systemAdminRole.id}', NOW(), NOW());
  `);
  console.log("─".repeat(50));

  console.log("\n🎉 Seeding complete!");
  console.log("\n📊 Summary:");
  console.log(`   • ${systemPermissions.length} system permissions`);
  console.log(`   • ${orgPermissions.length} organisation permissions`);
  console.log(`   • 2 system roles (Admin, Support)`);
  console.log(`   • ${predefinedRoles.length} organisation roles`);
  console.log(`   • ${plans.length} subscription plans`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
