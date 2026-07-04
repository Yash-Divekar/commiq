// =============================================================================
// ORGANISATION MODULE - CONTROLLER
// =============================================================================

import type { Request, Response } from "express";
import { successResponse, errorResponse } from "../../lib/api-response.js";
import { organisationService } from "./organisation.service.js";

export const createOrganisation = async (req: Request, res: Response) => {
  try {
    const org = await organisationService.create(req.body);
    res.status(201).json(org);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to create organisation" });
  }
};

export const getOrganisation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Organisation ID is required" });
    }
    const org = await organisationService.findById(id);

    if (!org) {
      return res.status(404).json({ message: "Organisation not found" });
    }

    res.json(org);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: err.message ?? "Failed to fetch organisation" });
  }
};

const coerceQueryValue = (value: unknown): string | undefined => {
  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value) && value.length > 0) {
    return value[0];
  }

  return undefined;
};

const parsePositiveInt = (value: unknown, fallback: number) => {
  const coerced = Number(coerceQueryValue(value));
  return Number.isFinite(coerced) && coerced > 0 ? Math.floor(coerced) : fallback;
};

export const listOrganisations = async (req: Request, res: Response) => {
  try {
    const page = parsePositiveInt(req.query.page, 1);
    const limitQuery = req.query.limit ?? req.query.pageSize;
    const pageSize = Math.min(parsePositiveInt(limitQuery, 10), 100);
    const search = coerceQueryValue(req.query.search)?.trim();

    const paginateParams: { page?: number; pageSize?: number; search?: string } = {
      page,
      pageSize,
    };
    if (search?.length) {
      paginateParams.search = search;
    }
    const result = await organisationService.paginate(paginateParams);

    return successResponse(res, "Organisations fetched", result);
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to fetch organisations",
      "ORG_LIST_FAILED"
    );
  }
};

export const updateOrganisation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Organisation ID is required" });
    }
    const org = await organisationService.update(id, req.body);
    res.json(org);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to update organisation" });
  }
};

export const deleteOrganisation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Organisation ID is required" });
    }
    await organisationService.delete(id);
    res.status(204).send();
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ message: err.message ?? "Failed to delete organisation" });
  }
};

export const verifyOrganisation = async (req: Request, res: Response) => {
  try {
    const identifier = req.query.identifier;

    if (!identifier || typeof identifier !== "string") {
      return errorResponse(res, 400, "identifier query parameter is required", "ORG_IDENTIFIER_REQUIRED");
    }

    const organisation = await organisationService.findByIdentifier(identifier);

    if (!organisation) {
      return errorResponse(res, 404, "Organisation not registered", "ORG_NOT_FOUND");
    }

    return successResponse(res, "Organisation verified", {
      organisationId: organisation.id,
      organisationName: organisation.organisationName,
      clerkOrganisationId: organisation.clerkOrganisationId,
      metadata: organisation.metadata,
      contactInfo: organisation.contactInfo,
      activeSubscription: organisation.activeSubscription
        ? {
            status: organisation.activeSubscription.status,
            billingInterval: organisation.activeSubscription.billingInterval,
            plan: organisation.activeSubscription.plan
              ? {
                  id: organisation.activeSubscription.plan.id,
                  name: organisation.activeSubscription.plan.name,
                  displayName: organisation.activeSubscription.plan.displayName,
                }
              : undefined,
          }
        : null,
    });
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to verify organisation",
      "ORG_VERIFY_FAILED"
    );
  }
};

export const checkOrganisationMembership = async (req: Request, res: Response) => {
  try {
    const { organisationId } = req.params;
    const clerkId = req.query.clerkId;

    if (!organisationId || typeof organisationId !== "string") {
      return errorResponse(res, 400, "organisationId parameter is required", "ORG_ID_REQUIRED");
    }

    if (!clerkId || typeof clerkId !== "string") {
      return errorResponse(res, 400, "clerkId query parameter is required", "CLERK_ID_REQUIRED");
    }

    const { organisation, isMember, user } = await organisationService.checkUserMembership(
      organisationId,
      clerkId
    );

    if (!organisation) {
      return errorResponse(res, 404, "Organisation not found", "ORG_NOT_FOUND");
    }

    return successResponse(res, isMember ? "User is a member" : "User not part of organisation", {
      organisationId: organisation.id,
      clerkOrganisationId: organisation.clerkOrganisationId,
      isMember,
      user: isMember
        ? {
            id: user!.id,
            email: user!.email,
            firstName: user!.firstName,
            lastName: user!.lastName,
            userRoles: user!.userRoles?.map((roleAssignment: any) => ({
              id: roleAssignment.role.id,
              name: roleAssignment.role.name,
              displayName: roleAssignment.role.displayName,
              level: roleAssignment.role.level,
              isPrimary: roleAssignment.isPrimary,
            })),
          }
        : null,
    });
  } catch (err: any) {
    console.error(err);
    return errorResponse(
      res,
      500,
      err.message ?? "Failed to check membership",
      "ORG_MEMBERSHIP_CHECK_FAILED"
    );
  }
};
