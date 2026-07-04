
import { z } from "zod";

// =============================================================================
// SCHEMAS
// =============================================================================

export const CreateUserSchema = z.object({
    email: z.string().email(),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    phoneNumber: z.string().optional(),
    whatsappNumber: z.string().optional(),
    gender: z.string().optional(),
    dob: z.string().transform((str) => new Date(str)).optional().or(z.date().optional()),
    organisationId: z.string().cuid(),

    // Auth/Identity fields
    clerkUserId: z.string().optional(),
    authProvider: z.string().default("email_password").optional(),
    authIdentities: z.any().optional(),

    // Optional initial role assignment
    role: z.enum(["admin", "manager", "user"]).optional().default("user"),
    status: z.enum(["active", "inactive", "suspended"]).optional().default("active"),
});

export const UpdateUserSchema = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    phoneNumber: z.string().optional(),
    whatsappNumber: z.string().optional(),
    gender: z.string().optional(),
    dob: z.string().transform((str) => new Date(str)).optional().or(z.date().optional()),

    // Role updates are usually handled via separate RBAC endpoints, but if included here:
    roleId: z.string().optional(),
});

// =============================================================================
// TYPES
// =============================================================================

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;
