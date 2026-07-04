// =============================================================================
// ORGANISATION MODULE - ROUTES
// =============================================================================

import { Router } from "express";
import {
  createOrganisation,
  getOrganisation,
  listOrganisations,
  updateOrganisation,
  deleteOrganisation,
  verifyOrganisation,
  checkOrganisationMembership,
} from "./organisation.controller.js";

const router = Router();

router.post("/", createOrganisation);
router.get("/", listOrganisations);
router.get("/:id", getOrganisation);
router.patch("/:id", updateOrganisation);
router.delete("/:id", deleteOrganisation);

const publicRouter = Router();

publicRouter.get("/verify", verifyOrganisation);
publicRouter.get("/:organisationId/users/check-membership", checkOrganisationMembership);

export const organisationPublicRoutes = publicRouter;

export default router;
