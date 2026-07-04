import { Pool } from 'pg';
import { generateId } from '../../../shared/utils/helpers.js';
import { logger } from '../../../shared/logger/logger.js';

export interface OrganizationRecord {
  id: string;
  name: string;
  slug: string;
  clerkOrgId?: string | null;
  metadata?: string | null;
  createdAt: string;
  updatedAt: string;
}

export class OrganizationRepository {
  constructor(private pool: Pool) {}

  async create(input: { name: string; slug: string; clerkOrgId?: string | null; metadata?: object | null; }) {
    const id = generateId();
    const query = `
      INSERT INTO organizations (id, name, slug, clerk_org_id, metadata)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const values = [id, input.name, input.slug, input.clerkOrgId || null, input.metadata ? JSON.stringify(input.metadata) : null];
    const result = await this.pool.query(query, values);
    logger.info(`✅ Organization created: ${input.name}`);
    return this.mapRow(result.rows[0]);
  }

  async findById(id: string) {
    const result = await this.pool.query('SELECT * FROM organizations WHERE id = $1', [id]);
    return result.rows.length ? this.mapRow(result.rows[0]) : null;
  }

  async findBySlug(slug: string) {
    const result = await this.pool.query('SELECT * FROM organizations WHERE slug = $1', [slug]);
    return result.rows.length ? this.mapRow(result.rows[0]) : null;
  }

  async findByIdentifier(identifier: string) {
    // identifier could be id, slug or name
    const result = await this.pool.query(
      'SELECT * FROM organizations WHERE id = $1 OR slug = $1 OR name = $1',
      [identifier]
    );
    return result.rows.length ? this.mapRow(result.rows[0]) : null;
  }

  async delete(id: string) {
    const result = await this.pool.query('DELETE FROM organizations WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }

  private mapRow(row: any): OrganizationRecord {
    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      clerkOrgId: row.clerk_org_id,
      metadata: row.metadata,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}

export default OrganizationRepository;
