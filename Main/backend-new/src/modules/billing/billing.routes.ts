// =============================================================================
// BILLING MODULE - ROUTES
// =============================================================================

import { Router } from "express";
import {
  getPlans,
  getPlan,
  createPlan,
  updatePlan,
  getCurrentSubscription,
  getSubscriptionHistory,
  createSubscription,
  cancelSubscription,
  changePlan,
  getTransactions,
  getTransaction,
  getBankDetails,
  saveBankDetails,
  checkLimit,
  checkFeature,
} from "./billing.controller.js";
import {
  attachAuthContext,
  requirePermission,
  requireSystemUser,
} from "../auth/auth.middleware.js";

const router = Router();

// All routes require auth context
router.use(attachAuthContext);

// ---------------------------------------------------------------------------
// PLANS (Public: view, System: manage)
// ---------------------------------------------------------------------------
router.get("/plans", getPlans);
router.get("/plans/:id", getPlan);
router.post("/plans", requireSystemUser, createPlan);
router.patch("/plans/:id", requireSystemUser, updatePlan);

// ---------------------------------------------------------------------------
// SUBSCRIPTIONS
// ---------------------------------------------------------------------------
router.get("/subscription", getCurrentSubscription);
router.get("/subscription/history", getSubscriptionHistory);
router.post("/subscription", requirePermission("subscription:update"), createSubscription);
router.post("/subscription/:id/cancel", requirePermission("subscription:update"), cancelSubscription);
router.post("/subscription/:id/change-plan", requirePermission("subscription:update"), changePlan);

// System admin: manage any org's subscription
router.get("/org/:organisationId/subscription/history", requireSystemUser, getSubscriptionHistory);

// ---------------------------------------------------------------------------
// TRANSACTIONS
// ---------------------------------------------------------------------------
router.get("/transactions", requirePermission("transaction:read"), getTransactions);
router.get("/transactions/:id", requirePermission("transaction:read"), getTransaction);

// System admin: view any org's transactions
router.get("/org/:organisationId/transactions", requireSystemUser, getTransactions);

// ---------------------------------------------------------------------------
// BANK DETAILS
// ---------------------------------------------------------------------------
router.get("/bank-details", requirePermission("billing:read"), getBankDetails);
router.put("/bank-details", requirePermission("billing:manage"), saveBankDetails);

// ---------------------------------------------------------------------------
// USAGE & LIMITS
// ---------------------------------------------------------------------------
router.get("/check-limit", checkLimit);
router.get("/check-feature", checkFeature);

export default router;
