import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://127.0.0.1:4177' },
  webServer: {
    command: 'node scripts/servir.mjs out 4177',
    url: 'http://127.0.0.1:4177/',
    reuseExistingServer: true,
  },
});
