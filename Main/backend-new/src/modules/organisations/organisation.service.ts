// =============================================================================
// ORGANISATION MODULE - SERVICE
// =============================================================================

import { db } from "../../repositories/index.js";

const buildOrganisationIdentifierFilter = (identifier: string) => ({
  OR: [
    { id: identifier },
    { clerkOrganisationId: identifier },
    { organisationName: { equals: identifier, mode: "insensitive" as const } },
    {
      metadata: {
        path: ["slug"],
        equals: identifier,
      },
    },
  ],
});

export class OrganisationService {
  async create(data: {
    organisationName: string;
    clerkOrganisationId?: string;
    gstinOrPan?: string;
    ownerDetails?: any;
    contactInfo?: any;
    websiteUrl?: string;
    privacyPolicyUrl?: string;
    termsOfServiceUrl?: string;
    typeOfBusiness?: string;
    metadata?: any;
  }) {
    return db.organisation.create(data);
  }

  async findById(id: string) {
    return db.organisation.findById(id, {
      users: true,
      roles: true,
      activeSubscription: {
        include: { plan: true },
      },
      bankDetails: true,
    });
  }

  async findByClerkId(clerkOrganisationId: string) {
    return db.organisation.findUnique(
      { clerkOrganisationId },
      {
        users: true,
        activeSubscription: { include: { plan: true } },
      }
    );
  }

  async findAll() {
    return db.organisation.findAll({
      activeSubscription: { include: { plan: true } },
    });
  }

  async findByIdentifier(identifier: string) {
    return db.organisation.findFirst({
      where: buildOrganisationIdentifierFilter(identifier),
      include: {
        activeSubscription: {
          include: { plan: true },
        },
      },
    });
  }

  async checkUserMembership(identifier: string, clerkUserId: string) {
    const organisation = await db.organisation.findFirst({
      where: buildOrganisationIdentifierFilter(identifier),
    });

    if (!organisation) {
      return { organisation: null, isMember: false, user: null } as const;
    }

    const user = await db.user.findUnique({
      where: { clerkUserId },
      include: {
        userRoles: {
          include: { role: true },
        },
      },
    });

    if (!user || user.organisationId !== organisation.id) {
      return { organisation, isMember: false, user: null } as const;
    }

    return { organisation, isMember: true, user } as const;
  }

  async update(id: string, data: Record<string, any>) {
    return db.organisation.update(id, data);
  }

  async delete(id: string) {
    return db.organisation.delete(id);
  }

  async paginate(options: { page?: number; pageSize?: number; search?: string }) {
    const where = options.search
      ? { organisationName: { contains: options.search, mode: "insensitive" as const } }
      : {};

    return db.organisation.paginate({
      where,
      page: options.page ?? 1,
      pageSize: options.pageSize ?? 10,
      orderBy: { createdAt: "desc" },
      include: { activeSubscription: { include: { plan: true } } },
    });
  }
}

export const organisationService = new OrganisationService();
