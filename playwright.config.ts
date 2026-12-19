import { defineConfig } from '@playwright/test';

/**
 * Конфігурація Playwright для API/LLM тестів (браузер не потрібен).
 * Один worker знижує ймовірність rate limit Groq під час навчального запуску.
 * Retries=0: не маскуємо нестабільність LLM повторними запусками.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
});
