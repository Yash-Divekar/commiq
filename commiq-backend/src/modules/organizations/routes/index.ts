import { Router } from 'express';
import {
  createOrganization,
  deleteOrganization,
  verifyOrganization,
  addUserToOrganization,
  checkUserMembership,
} from '../controller/OrganizationController.js';

const router = Router();

router.get('/api/v1/organizations/verify', verifyOrganization);
router.post('/api/v1/organizations', createOrganization);
router.delete('/api/v1/organizations/:id', deleteOrganization);
router.post('/api/v1/organizations/:orgId/users', addUserToOrganization);
router.get('/api/v1/organizations/:orgId/users/check-membership', checkUserMembership);

export default router;
