// =============================================================================
// BILLING MODULE - CONTROLLER
// =============================================================================

import type { Request, Response } from "express";
import { billingService } from "./billing.service.js";

// ===========================================================================
// PLANS
// ===========================================================================

export const getPlans = async (req: Request, res: Response) => {
  try {
    const includePrivate = req.authContext?.type === "system";
    const plans = await billingService.getPlans(includePrivate);
    res.json(plans);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch plans" });
  }
};

export const getPlan = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Plan ID required" });
    }

    const plan = await billingService.getPlanById(id);

    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    res.json(plan);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch plan" });
  }
};

export const createPlan = async (req: Request, res: Response) => {
  try {
    const plan = await billingService.createPlan(req.body);
    res.status(201).json(plan);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to create plan" });
  }
};

export const updatePlan = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Plan ID required" });
    }

    const plan = await billingService.updatePlan(id, req.body);
    res.json(plan);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to update plan" });
  }
};

// ===========================================================================
// SUBSCRIPTIONS
// ===========================================================================

export const getCurrentSubscription = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const subscription = await billingService.getOrganisationSubscription(organisationId);
    res.json(subscription);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch subscription" });
  }
};

export const getSubscriptionHistory = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId || req.params.organisationId;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const subscriptions = await billingService.getSubscriptionHistory(organisationId);
    res.json(subscriptions);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch subscription history" });
  }
};

export const createSubscription = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId || req.body.organisationId;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const subscription = await billingService.createSubscription({
      ...req.body,
      organisationId,
    });

    res.status(201).json(subscription);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to create subscription" });
  }
};

export const cancelSubscription = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Subscription ID required" });
    }

    const { reason, immediate } = req.body;

    const subscription = await billingService.cancelSubscription(id, reason, immediate);
    res.json(subscription);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to cancel subscription" });
  }
};

export const changePlan = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Subscription ID required" });
    }

    const { planId } = req.body;

    const subscription = await billingService.changePlan(id, planId);
    res.json(subscription);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to change plan" });
  }
};

// ===========================================================================
// TRANSACTIONS
// ===========================================================================

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId || req.params.organisationId;
    const { page, pageSize } = req.query;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const options: { page?: number; pageSize?: number } = {};
    if (page) options.page = parseInt(page as string);
    if (pageSize) options.pageSize = parseInt(pageSize as string);

    const result = await billingService.getOrganisationTransactions(organisationId, options);

    res.json(result);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch transactions" });
  }
};

export const getTransaction = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Transaction ID required" });
    }

    const transaction = await billingService.getTransaction(id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.json(transaction);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch transaction" });
  }
};

// ===========================================================================
// BANK DETAILS
// ===========================================================================

export const getBankDetails = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId || req.params.organisationId;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const bankDetails = await billingService.getBankDetails(organisationId);
    res.json(bankDetails);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch bank details" });
  }
};

export const saveBankDetails = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId || req.body.organisationId;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    const bankDetails = await billingService.saveBankDetails(organisationId, req.body);
    res.json(bankDetails);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to save bank details" });
  }
};

// ===========================================================================
// USAGE & LIMITS
// ===========================================================================

export const checkLimit = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId;
    const { limitKey, currentUsage } = req.query;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    if (!limitKey) {
      return res.status(400).json({ message: "limitKey is required" });
    }

    const result = await billingService.checkLimit(
      organisationId,
      limitKey as string,
      parseInt(currentUsage as string) || 0
    );

    res.json(result);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to check limit" });
  }
};

export const checkFeature = async (req: Request, res: Response) => {
  try {
    const organisationId = req.authContext?.organisationId;
    const { featureKey } = req.query;

    if (!organisationId) {
      return res.status(400).json({ message: "Organisation ID required" });
    }

    if (!featureKey) {
      return res.status(400).json({ message: "featureKey is required" });
    }

    const hasFeature = await billingService.hasFeature(organisationId, featureKey as string);
    res.json({ featureKey, hasFeature });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to check feature" });
  }
};
