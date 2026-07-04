// =============================================================================
// BILLING MODULE - SERVICE
// =============================================================================

import { db } from "../../repositories/index.js";

export class BillingService {
  // ===========================================================================
  // SUBSCRIPTION PLANS
  // ===========================================================================

  async createPlan(data: {
    name: string;
    displayName: string;
    description?: string;
    priceMonthly?: number;
    priceYearly?: number;
    currency?: string;
    features?: Record<string, any>;
    limits?: Record<string, any>;
    trialDays?: number;
    isActive?: boolean;
    isPublic?: boolean;
    sortOrder?: number;
  }) {
    return db.subscriptionPlan.create(data);
  }

  async getPlans(includePrivate = false) {
    const where = includePrivate ? { isActive: true } : { isActive: true, isPublic: true };
    return db.subscriptionPlan.findMany({
      where,
      orderBy: { sortOrder: "asc" },
    });
  }

  async getPlanById(id: string) {
    return db.subscriptionPlan.findById(id);
  }

  async updatePlan(id: string, data: Partial<{
    displayName: string;
    description: string;
    priceMonthly: number;
    priceYearly: number;
    features: Record<string, any>;
    limits: Record<string, any>;
    isActive: boolean;
    isPublic: boolean;
    sortOrder: number;
  }>) {
    return db.subscriptionPlan.update(id, data);
  }

  // ===========================================================================
  // SUBSCRIPTIONS
  // ===========================================================================

  async createSubscription(data: {
    organisationId: string;
    planId: string;
    billingInterval?: "MONTHLY" | "QUARTERLY" | "YEARLY" | "LIFETIME";
    status?: "ACTIVE" | "TRIALING" | "PAST_DUE" | "CANCELLED" | "EXPIRED" | "PAUSED";
    startDate?: Date;
    endDate?: Date;
    trialEndsAt?: Date;
  }) {
    const subscription = await db.subscription.create({
      ...data,
      status: data.status || "TRIALING",
      billingInterval: data.billingInterval || "MONTHLY",
      startDate: data.startDate || new Date(),
    });

    // Set as active subscription for org
    await db.organisation.update(data.organisationId, {
      activeSubscriptionId: subscription.id,
    });

    return subscription;
  }

  async getSubscription(id: string) {
    return db.subscription.findById(id, {
      plan: true,
      organisation: true,
      transactions: true,
    });
  }

  async getOrganisationSubscription(organisationId: string) {
    const org = await db.organisation.findById(organisationId, {
      activeSubscription: { include: { plan: true } },
    });
    return org?.activeSubscription;
  }

  async getSubscriptionHistory(organisationId: string) {
    return db.subscription.findMany({
      where: { organisationId },
      include: { plan: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async updateSubscription(id: string, data: Partial<{
    status: "ACTIVE" | "TRIALING" | "PAST_DUE" | "CANCELLED" | "EXPIRED" | "PAUSED";
    endDate: Date;
    cancelledAt: Date;
    cancelReason: string;
    cancelAtPeriodEnd: boolean;
    currentPeriodStart: Date;
    currentPeriodEnd: Date;
    nextBillingDate: Date;
  }>) {
    return db.subscription.update(id, data);
  }

  async cancelSubscription(id: string, reason?: string, immediate = false) {
    const data: Record<string, any> = {
      cancelledAt: new Date(),
      cancelReason: reason,
    };

    if (immediate) {
      data.status = "CANCELLED";
      data.endDate = new Date();
    } else {
      data.cancelAtPeriodEnd = true;
    }

    return db.subscription.update(id, data);
  }

  async changePlan(subscriptionId: string, newPlanId: string) {
    return db.subscription.update(subscriptionId, {
      planId: newPlanId,
    });
  }

  // ===========================================================================
  // TRANSACTIONS
  // ===========================================================================

  async createTransaction(data: {
    organisationId: string;
    subscriptionId?: string;
    type?: "PAYMENT" | "REFUND" | "CREDIT" | "ADJUSTMENT";
    status?: "PENDING" | "SUCCEEDED" | "FAILED" | "REFUNDED" | "PARTIALLY_REFUNDED";
    amount: number;
    currency?: string;
    taxAmount?: number;
    totalAmount: number;
    paymentMethod?: string;
    paymentGateway?: string;
    gatewayTransactionId?: string;
    gatewayResponse?: Record<string, any>;
    invoiceNumber?: string;
    invoiceUrl?: string;
  }) {
    return db.transaction.create({
      ...data,
      type: data.type || "PAYMENT",
      status: data.status || "PENDING",
      currency: data.currency || "INR",
    });
  }

  async getTransaction(id: string) {
    return db.transaction.findById(id, {
      subscription: { include: { plan: true } },
      organisation: true,
    });
  }

  async getOrganisationTransactions(organisationId: string, options?: {
    page?: number;
    pageSize?: number;
  }) {
    return db.transaction.paginate({
      where: { organisationId },
      include: { subscription: { include: { plan: true } } },
      orderBy: { createdAt: "desc" },
      page: options?.page ?? 1,
      pageSize: options?.pageSize ?? 20,
    });
  }

  async updateTransaction(id: string, data: Partial<{
    status: "PENDING" | "SUCCEEDED" | "FAILED" | "REFUNDED" | "PARTIALLY_REFUNDED";
    gatewayTransactionId: string;
    gatewayResponse: Record<string, any>;
    paidAt: Date;
    failedAt: Date;
    invoiceUrl: string;
  }>) {
    return db.transaction.update(id, data);
  }

  async markTransactionSucceeded(id: string, gatewayResponse?: Record<string, any>) {
    return db.transaction.update(id, {
      status: "SUCCEEDED",
      paidAt: new Date(),
      gatewayResponse,
    });
  }

  async markTransactionFailed(id: string, gatewayResponse?: Record<string, any>) {
    return db.transaction.update(id, {
      status: "FAILED",
      failedAt: new Date(),
      gatewayResponse,
    });
  }

  async refundTransaction(id: string, amount: number, reason?: string) {
    const transaction = await db.transaction.findById(id);

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    return db.transaction.update(id, {
      status: amount >= transaction.totalAmount ? "REFUNDED" : "PARTIALLY_REFUNDED",
      refundedAmount: amount,
      refundReason: reason,
      refundedAt: new Date(),
    });
  }

  // ===========================================================================
  // BANK DETAILS
  // ===========================================================================

  async saveBankDetails(organisationId: string, data: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    ifscCode?: string;
    swiftCode?: string;
    routingNumber?: string;
    branchName?: string;
    accountType?: string;
  }) {
    const org = await db.organisation.findById(organisationId);

    if (org?.bankDetailsId) {
      // Update existing
      return db.bankDetails.update(org.bankDetailsId, data);
    }

    // Create new and link
    const bankDetails = await db.bankDetails.create({
      ...data,
      isPrimary: true,
    });

    await db.organisation.update(organisationId, {
      bankDetailsId: bankDetails.id,
    });

    return bankDetails;
  }

  async getBankDetails(organisationId: string) {
    const org = await db.organisation.findById(organisationId, {
      bankDetails: true,
    });
    return org?.bankDetails;
  }

  // ===========================================================================
  // USAGE & LIMITS
  // ===========================================================================

  async checkLimit(organisationId: string, limitKey: string, currentUsage: number): Promise<{
    allowed: boolean;
    limit: number | null;
    usage: number;
    remaining: number | null;
  }> {
    const subscription = await this.getOrganisationSubscription(organisationId);

    if (!subscription?.plan?.limits) {
      return { allowed: true, limit: null, usage: currentUsage, remaining: null };
    }

    const limit = subscription.plan.limits[limitKey];

    if (limit === undefined || limit === null || limit === -1) {
      return { allowed: true, limit: null, usage: currentUsage, remaining: null };
    }

    const allowed = currentUsage < limit;
    const remaining = Math.max(0, limit - currentUsage);

    return { allowed, limit, usage: currentUsage, remaining };
  }

  async hasFeature(organisationId: string, featureKey: string): Promise<boolean> {
    const subscription = await this.getOrganisationSubscription(organisationId);

    if (!subscription?.plan?.features) {
      return false;
    }

    return Boolean(subscription.plan.features[featureKey]);
  }
}

export const billingService = new BillingService();
