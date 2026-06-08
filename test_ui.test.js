const { test, expect } = require('@playwright/test');
const path = require('path');

test('Approval workflow test', async ({ page }) => {
  const fileUrl = `file://${path.resolve(__dirname, 'mock_test.html')}`;
  await page.goto(fileUrl);

  // Verify table loaded with Menunggu Persetujuan
  const statusCell = page.locator('td', { hasText: 'Menunggu Persetujuan' });
  await expect(statusCell).toBeVisible();

  // Verify Setujui button exists
  const btnSetujui = page.locator('.btn-setujui');
  await expect(btnSetujui).toBeVisible();

  // Click Setujui
  await btnSetujui.click();

  // Confirm SweetAlert
  const confirmBtn = page.locator('.swal2-confirm');
  await expect(confirmBtn).toBeVisible();
  await confirmBtn.click();

  // Wait for success alert and close it
  const okBtn = page.locator('.swal2-confirm', { hasText: 'OK' });
  await expect(okBtn).toBeVisible();
  await okBtn.click();

  // Verify Status changed to Disetujui
  const newStatusCell = page.locator('td', { hasText: 'Disetujui' });
  await expect(newStatusCell).toBeVisible();

  // Verify Cetak button appears
  const btnCetak = page.locator('.btn-cetak');
  await expect(btnCetak).toBeVisible();
});
