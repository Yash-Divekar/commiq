export interface AccessRule {
  role?: string;
  roles?: string[];
  permission?: string | string[];
  permissions?: string[];
  feature?: string | string[];
  features?: string[];
  allowAll?: boolean;
}

export interface AccessEvaluator {
  role?: string;
  hasRole: (roles: string | string[]) => boolean;
  hasPermission: (permissions: string | string[]) => boolean;
  hasFeature: (features: string | string[]) => boolean;
}

const ADMIN_ROLES = ["admin", "superadmin", "owner"]; // system_admin has separate nav

function normalizeTarget(value?: string | string[]): string[] {
  if (!value) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.map((entry) => entry.trim()).filter(Boolean);
}

export function isRuleSatisfied(rule: AccessRule | undefined, ctx: AccessEvaluator): boolean {
  if (!rule) return true;
  if (rule.allowAll) return true;

  const userRole = ctx.role?.toLowerCase();
  console.debug("[AccessRules] Checking rule", { rule, userRole });
  if (userRole && ADMIN_ROLES.includes(userRole)) {
    return true;
  }

  const normalizedRoles = [...normalizeTarget(rule.role), ...normalizeTarget(rule.roles)];
  if (normalizedRoles.length && ctx.hasRole(normalizedRoles)) {
    return true;
  }

  const permissionTargets = [...normalizeTarget(rule.permission), ...normalizeTarget(rule.permissions)];
  if (permissionTargets.length && ctx.hasPermission(permissionTargets)) {
    return true;
  }

  const featureTargets = [...normalizeTarget(rule.feature), ...normalizeTarget(rule.features)];
  if (featureTargets.length && ctx.hasFeature(featureTargets)) {
    return true;
  }

  // If no specific requirement was provided, default to allow.
  if (!normalizedRoles.length && !permissionTargets.length && !featureTargets.length) {
    return true;
  }

  return false;
}
