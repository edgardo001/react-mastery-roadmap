# 27 — E2E Testing con Playwright

Las pruebas E2E (end-to-end) verifican flujos completos del usuario en el navegador real. Playwright es la herramienta líder soportando Chrome, Firefox y Safari. Aprenderás a automatizar navegación, interacciones, assertions y capturas de pantalla.

## Conceptos Clave

### Instalación
```bash
npm install -D @playwright/test
npx playwright install
```

### Configuración
```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
```

### Primer test
```ts
// e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test('usuario puede iniciar sesión', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name="email"]', 'test@mail.com');
  await page.fill('[name="password"]', '123456');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('/dashboard');
  await expect(page.locator('text=Bienvenido')).toBeVisible();
});
```

### Page Object Model
```ts
// e2e/pages/LoginPage.ts
class LoginPage {
  constructor(private page) {}

  async goto() { await this.page.goto('/login'); }
  async login(email: string, password: string) {
    await this.page.fill('[name="email"]', email);
    await this.page.fill('[name="password"]', password);
    await this.page.click('button[type="submit"]');
  }
}
```

### Test de API
```ts
test('API responde correctamente', async ({ request }) => {
  const res = await request.get('/api/users');
  expect(res.ok()).toBeTruthy();
  const data = await res.json();
  expect(data.length).toBeGreaterThan(0);
});
```

## ▶️ Cómo ejecutar

```bash
cd 27-e2e-playwright
npm install
npx playwright install
npm run dev          # En otra terminal: iniciar servidor
npx playwright test  # Ejecutar tests
npx playwright test --ui  # UI interactiva
npx playwright show-report  # Ver reporte HTML
```
