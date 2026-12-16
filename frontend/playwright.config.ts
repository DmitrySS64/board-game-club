import { defineConfig } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const apiURL = 'http://127.0.0.1:4300'
const baseURL = 'http://127.0.0.1:4175'
const preview = process.env.TEST_PREVIEW === '1'
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  outputDir: './node_modules/.cache/test-results/' + randomUUID(),
  timeout: 45000,
  workers: 1,
  use: {
    baseURL,
    channel: process.env.BROWSER_CHANNEL || undefined,
    viewport: { width: 1280, height: 900 },
    screenshot: 'only-on-failure',
  },
  webServer: [
    {
      command: preview ? 'node ../backend/dist/server.js' : 'node ../backend/src/server.ts',
      url: apiURL + '/api/health',
      env: { PORT: '4300', DATA_DIR: join(tmpdir(), 'club-test-' + randomUUID()) },
    },
    {
      command: 'npm run ' + (preview ? 'preview' : 'dev') + ' -- --host 127.0.0.1 --port 4175 --strictPort',
      url: baseURL,
      env: { API_TARGET: apiURL },
    },
  ],
})
