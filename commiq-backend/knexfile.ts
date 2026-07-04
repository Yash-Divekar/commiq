import type { Knex } from 'knex';
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'pg',
    connection: DATABASE_URL,
    migrations: {
      directory: './src/migrations',
      extension: 'ts',
      loadExtensions: ['.ts'],
    },
    seeds: {
      directory: './src/seeds',
      extension: 'ts',
      loadExtensions: ['.ts'],
    },
  },

  staging: {
    client: 'pg',
    connection: DATABASE_URL,
    migrations: {
      directory: './dist/migrations',
      extension: 'js',
    },
    seeds: {
      directory: './dist/seeds',
      extension: 'js',
    },
  },

  production: {
    client: 'pg',
    connection: DATABASE_URL,
    pool: { min: 2, max: 10 },
    migrations: {
      directory: './dist/migrations',
      extension: 'js',
    },
    seeds: {
      directory: './dist/seeds',
      extension: 'js',
    },
  },
};

export default config;
