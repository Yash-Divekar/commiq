import { OrganizationRepository } from '../repository/OrganizationRepository.js';
import { HttpError } from '../../../shared/middleware/errorHandler.js';

export class OrganizationService {
  constructor(private orgRepo: OrganizationRepository) {}

  async createOrganization(input: { name: string; slug: string; clerkOrgId?: string | null; metadata?: object | null }) {
    if (!input.name || !input.slug) {
      throw new HttpError(400, 'Name and slug are required');
    }

    // Ensure slug uniqueness
    const existing = await this.orgRepo.findBySlug(input.slug);
    if (existing) {
      throw new HttpError(409, 'Organization slug already exists');
    }

    return await this.orgRepo.create(input);
  }

  async getByIdentifier(identifier: string) {
    if (!identifier) {
      throw new HttpError(400, 'Identifier is required');
    }
    const org = await this.orgRepo.findByIdentifier(identifier);
    if (!org) {
      throw new HttpError(404, 'Organization not found');
    }
    return org;
  }

  async deleteOrganization(id: string) {
    if (!id) throw new HttpError(400, 'Organization id is required');
    const deleted = await this.orgRepo.delete(id);
    if (!deleted) throw new HttpError(404, 'Organization not found');
    return { deleted: true };
  }
}

export default OrganizationService;
