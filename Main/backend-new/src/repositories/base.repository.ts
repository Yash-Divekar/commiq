import { prismaPg } from "../lib/prisma-postgres.js";

// =============================================================================
// BASE REPOSITORY CLASS
// =============================================================================

/**
 * Generic base repository providing common CRUD operations.
 * Pass the Prisma delegate (e.g., prismaPg.user) to the constructor.
 */
export class BaseRepository<TDelegate extends { [key: string]: any }> {
  protected model: TDelegate;

  constructor(model: TDelegate) {
    this.model = model;
  }

  // ---------------------------------------------------------------------------
  // CREATE
  // ---------------------------------------------------------------------------

  async create<D>(data: D): Promise<any> {
    return this.model.create({ data });
  }

  async createMany<D>(data: D[]): Promise<{ count: number }> {
    return this.model.createMany({ data, skipDuplicates: true });
  }

  // ---------------------------------------------------------------------------
  // READ
  // ---------------------------------------------------------------------------

  async findById(id: string, include?: Record<string, any>): Promise<any | null> {
    return this.model.findUnique({
      where: { id },
      ...(include && { include }),
    });
  }

  async findUnique(
    whereOrOptions: Record<string, any>,
    include?: Record<string, any>
  ): Promise<any | null> {
    const looksLikeOptions = ["where", "include", "select", "orderBy", "skip", "take"].some((key) =>
      Object.prototype.hasOwnProperty.call(whereOrOptions ?? {}, key)
    );

    if (looksLikeOptions) {
      return this.model.findUnique(whereOrOptions);
    }

    return this.model.findUnique({
      where: whereOrOptions,
      ...(include && { include }),
    });
  }

  async findFirst(
    whereOrOptions: Record<string, any>,
    include?: Record<string, any>
  ): Promise<any | null> {
    const looksLikeOptions = ["where", "include", "select", "orderBy", "skip", "take"].some((key) =>
      Object.prototype.hasOwnProperty.call(whereOrOptions ?? {}, key)
    );

    if (looksLikeOptions) {
      return this.model.findFirst(whereOrOptions);
    }

    return this.model.findFirst({
      where: whereOrOptions,
      ...(include && { include }),
    });
  }

  async findMany(options?: {
    where?: Record<string, any>;
    include?: Record<string, any>;
    select?: Record<string, any>;
    orderBy?: Record<string, "asc" | "desc"> | Record<string, "asc" | "desc">[];
    skip?: number;
    take?: number;
  }): Promise<any[]> {
    return this.model.findMany(options);
  }

  async findAll(include?: Record<string, any>): Promise<any[]> {
    return this.model.findMany({
      ...(include && { include }),
    });
  }

  // ---------------------------------------------------------------------------
  // UPDATE
  // ---------------------------------------------------------------------------

  async update(id: string, data: Record<string, any>, include?: Record<string, any>): Promise<any> {
    return this.model.update({
      where: { id },
      data,
      ...(include && { include }),
    });
  }

  async updateWhere(where: Record<string, any>, data: Record<string, any>, include?: Record<string, any>): Promise<any> {
    return this.model.update({
      where,
      data,
      ...(include && { include }),
    });
  }

  async updateMany(where: Record<string, any>, data: Record<string, any>): Promise<{ count: number }> {
    return this.model.updateMany({ where, data });
  }

  async upsert(
    where: Record<string, any>,
    create: Record<string, any>,
    update: Record<string, any>,
    include?: Record<string, any>
  ): Promise<any> {
    return this.model.upsert({
      where,
      create,
      update,
      ...(include && { include }),
    });
  }

  // ---------------------------------------------------------------------------
  // DELETE
  // ---------------------------------------------------------------------------

  async delete(id: string): Promise<any> {
    return this.model.delete({ where: { id } });
  }

  async deleteWhere(where: Record<string, any>): Promise<any> {
    return this.model.delete({ where });
  }

  async deleteMany(where: Record<string, any>): Promise<{ count: number }> {
    return this.model.deleteMany({ where });
  }

  // ---------------------------------------------------------------------------
  // COUNT & EXISTS
  // ---------------------------------------------------------------------------

  async count(where?: Record<string, any>): Promise<number> {
    return this.model.count({ where });
  }

  async exists(where: Record<string, any>): Promise<boolean> {
    const count = await this.model.count({ where });
    return count > 0;
  }

  // ---------------------------------------------------------------------------
  // PAGINATION
  // ---------------------------------------------------------------------------

  async paginate(options: {
    where?: Record<string, any>;
    include?: Record<string, any>;
    select?: Record<string, any>;
    orderBy?: Record<string, "asc" | "desc"> | Record<string, "asc" | "desc">[];
    page?: number;
    pageSize?: number;
  }): Promise<{
    data: any[];
    meta: {
      total: number;
      page: number;
      pageSize: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
    };
  }> {
    const page = options.page || 1;
    const pageSize = options.pageSize || 10;
    const skip = (page - 1) * pageSize;

    const [data, total] = await Promise.all([
      this.model.findMany({
        where: options.where,
        include: options.include,
        select: options.select,
        orderBy: options.orderBy,
        skip,
        take: pageSize,
      }),
      this.model.count({ where: options.where }),
    ]);

    const totalPages = Math.ceil(total / pageSize);

    return {
      data,
      meta: {
        total,
        page,
        pageSize,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }
}

// =============================================================================
// PRE-INSTANTIATED REPOSITORIES FOR ALL MODELS
// =============================================================================

export const db = {
  // Core
  user: new BaseRepository(prismaPg.user),
  organisation: new BaseRepository(prismaPg.organisation),

  // RBAC - Organisation Level
  role: new BaseRepository(prismaPg.role),
  permission: new BaseRepository(prismaPg.permission),
  rolePermission: new BaseRepository(prismaPg.rolePermission),
  userRole: new BaseRepository(prismaPg.userRole),

  // RBAC - System Level
  systemUser: new BaseRepository(prismaPg.systemUser),
  systemRole: new BaseRepository(prismaPg.systemRole),
  systemRolePermission: new BaseRepository(prismaPg.systemRolePermission),

  // Billing
  bankDetails: new BaseRepository(prismaPg.bankDetails),
  subscriptionPlan: new BaseRepository(prismaPg.subscriptionPlan),
  subscription: new BaseRepository(prismaPg.subscription),
  transaction: new BaseRepository(prismaPg.transaction),

  // Misc
  invitation: new BaseRepository(prismaPg.invitation),
  auditLog: new BaseRepository(prismaPg.auditLog),

  // Raw Prisma client for complex queries & transactions
  $raw: prismaPg,

  // Transaction helper
  $transaction: prismaPg.$transaction.bind(prismaPg),
};

export type DB = typeof db;
