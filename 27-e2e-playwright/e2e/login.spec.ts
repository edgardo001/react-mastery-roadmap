import { test, expect } from '@playwright/test';

test('muestra el formulario de login', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Iniciar Sesión');
});

test('login exitoso redirige al dashboard', async ({ page }) => {
  await page.goto('/');
  await page.fill('[type="email"]', 'test@mail.com');
  await page.fill('[type="password"]', '123456');
  await page.click('button[type="submit"]');
  await expect(page.locator('text=Bienvenido')).toBeVisible();
});

test('muestra error con email inválido', async ({ page }) => {
  await page.goto('/');
  await page.fill('[type="email"]', 'invalido');
  await page.click('button[type="submit"]');
  await expect(page.locator('text=Email inválido')).toBeVisible();
});
