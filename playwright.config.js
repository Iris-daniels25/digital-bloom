import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:5181' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5181 --strictPort',
    url: 'http://127.0.0.1:5181',
    reuseExistingServer: false,
    env: {
      VITE_FORMSPREE_ENDPOINT: 'https://formspree.io/f/mockinquiry',
      VITE_COMMUNITY_SIGNUP_ENDPOINT: 'https://formspree.io/f/mockcommunity',
      VITE_SKINSENSE_SIGNUP_ENDPOINT: 'https://formspree.io/f/mockskinsense',
    },
  },
})
