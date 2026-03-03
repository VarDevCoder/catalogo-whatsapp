import { defineConfig } from 'vitest/config';
import { readFileSync } from 'fs';

// Cargar .env manualmente para tests
const envFile = readFileSync('.env', 'utf-8');
const envVars = {};
for (const line of envFile.split('\n')) {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const [key, ...rest] = trimmed.split('=');
    envVars[key.trim()] = rest.join('=').trim();
  }
}

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['./tests/setup.js'],
    testTimeout: 10000,
    env: {
      ...envVars,
      NODE_ENV: 'test',
    },
    fileParallelism: false,
    sequence: { concurrent: false },
  },
});
