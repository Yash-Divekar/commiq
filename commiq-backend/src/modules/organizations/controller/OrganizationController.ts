import { Request, Response } from 'express';
import { getPool } from '../../../shared/db/connection.js';
import { OrganizationRepository } from '../repository/OrganizationRepository.js';
import { OrganizationService } from '../service/OrganizationService.js';
import { UserRepository } from '../../users/repository/UserRepository.js';

let orgRepo: OrganizationRepository | null = null;
let orgService: OrganizationService | null = null;
let userRepo: UserRepository | null = null;

function ensureInitialized() {
  if (!orgRepo) {
    const pool = getPool();
    orgRepo = new OrganizationRepository(pool);
    orgService = new OrganizationService(orgRepo);
    userRepo = new UserRepository(pool);
  }
}

export async function createOrganization(req: Request, res: Response) {
  ensureInitialized();
  const payload = req.body;
  const org = await (orgService as OrganizationService).createOrganization(payload);
  res.status(201).json({ success: true, data: { organization: org } });
}

export async function deleteOrganization(req: Request, res: Response) {
  ensureInitialized();
  const { id } = req.params;
  await (orgService as OrganizationService).deleteOrganization(id);
  res.json({ success: true, message: 'Organization deleted' });
}

export async function verifyOrganization(req: Request, res: Response) {
  ensureInitialized();
  const identifier = String(req.query.identifier || '');
  const org = await (orgService as OrganizationService).getByIdentifier(identifier);
  res.json({ success: true, data: { organization: org } });
}

export async function addUserToOrganization(req: Request, res: Response) {
  ensureInitialized();
  const { orgId } = req.params;
  const { userId, role } = req.body;

  // verify org exists
  const org = await (orgRepo as OrganizationRepository).findById(orgId);
  if (!org) return res.status(404).json({ success: false, message: 'Organization not found' });

  const user = await (userRepo as UserRepository).findById(userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  // Insert mapping
  await getPool().query(
    `INSERT INTO user_organizations (user_id, organization_id, role) VALUES ($1, $2, $3) ON CONFLICT (user_id, organization_id) DO UPDATE SET role = EXCLUDED.role`,
    [userId, orgId, role || 'member']
  );

  res.status(201).json({ success: true, message: 'User added to organization' });
}

export async function checkUserMembership(req: Request, res: Response) {
  ensureInitialized();
  const { orgId } = req.params;
  const { userId, clerkId } = req.query;

  let uid = String(userId || '');

  // If clerkId is provided, try to resolve to internal user id
  if (!uid && clerkId) {
    const u = await (userRepo as UserRepository).findByClerkId(String(clerkId));
    if (u) uid = u.id;
  }

  if (!uid) return res.status(400).json({ success: false, message: 'userId or clerkId is required' });

  const result = await getPool().query(
    'SELECT * FROM user_organizations WHERE user_id = $1 AND organization_id = $2',
    [uid, orgId]
  );

  const member = result.rows.length > 0;
  res.json({ success: true, data: { member } });
}
