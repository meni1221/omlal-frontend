#!/usr/bin/env node
/**
 * Copies the backend OpenAPI contract into the frontend repo before type generation.
 * The backend repository is the single source of truth for the API.
 */
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, '../../omlal-backend/docs/openapi.yaml');
const targetDir = resolve(here, '../openapi');
const target = resolve(targetDir, 'omlal-api.yaml');

if (!existsSync(source)) {
  console.error(`[contract] Missing backend OpenAPI spec: ${source}`);
  console.error('[contract] Ask the Backend Architect to publish docs/openapi.yaml first.');
  process.exit(1);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);
console.log(`[contract] Synced ${source} -> ${target}`);
