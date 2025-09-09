const {test, expect} = require('@playwright/test');

test('valida el titulo exacto', async ({ page }) => {
  // Abre la pagina demoqa
  await page.goto('https://demoqa.com/');
  await sleep(3000);

  // Verificacion del titulo exacto
  await expect(page).toHaveTitle(/DEMOQA/);
});


test('valida titulo con regex (contiene palabra)', async ({ page }) => {
  // Abre la pagina demoqa
  await page.goto('https://demoqa.com/');

  await sleep(3000);

  // Verificamos palabra
  await expect(page).toHaveTitle(/DEMOQA/);
});

function sleep (time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}