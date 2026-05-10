const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const mockFilePath = path.resolve(__dirname, 'mock_index.html');
  await page.goto(`file://${mockFilePath}`);

  // Wait for the mock data to load
  await page.waitForSelector('text=John Doe');

  console.log("Checking initial state...");
  const johnDoeRow = page.locator('tr', { hasText: 'John Doe' });

  // Assert 'Menunggu Persetujuan' status badge
  if (await johnDoeRow.locator('text=Menunggu Persetujuan').count() > 0) {
     console.log("✅ 'Menunggu Persetujuan' badge found.");
  } else {
     console.error("❌ 'Menunggu Persetujuan' badge NOT found.");
     process.exit(1);
  }

  // Click 'Setujui'
  console.log("Approving 'John Doe'...");
  await johnDoeRow.locator('button:has-text("Setujui")').click();

  // Wait for SweetAlert and click 'Ya'
  await page.waitForSelector('.swal2-confirm');
  await page.click('.swal2-confirm');

  // Wait for Success SweetAlert and click 'OK'
  await page.waitForSelector('text=Status berhasil diupdate!');
  await page.click('.swal2-confirm');

  // Verify UI updated to 'Disetujui' and 'Cetak' is available
  await page.waitForSelector('text=John Doe');
  if (await johnDoeRow.locator('text=Disetujui').count() > 0) {
     console.log("✅ 'Disetujui' badge found after approval.");
  } else {
     console.error("❌ 'Disetujui' badge NOT found after approval.");
     process.exit(1);
  }

  if (await johnDoeRow.locator('button:has-text("Cetak")').count() > 0) {
     console.log("✅ 'Cetak' button found after approval.");
  } else {
     console.error("❌ 'Cetak' button NOT found after approval.");
     process.exit(1);
  }

  console.log("All tests passed!");
  await browser.close();
})();
