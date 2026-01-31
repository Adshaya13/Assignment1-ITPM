const { test, expect } = require('@playwright/test');

// Helper function to load website with retry and validation
async function loadWebsite(page, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await page.goto('https://tamil.changathi.com/', { 
        waitUntil: 'domcontentloaded',
        timeout: 30000 
      });
      
      // Wait for textarea to be available
      await page.waitForSelector('textarea', { timeout: 10000 });
      
      // Check if website loaded properly
      const title = await page.title();
      if (title && title.length > 0) {
        console.log(`✓ Website loaded successfully (attempt ${i + 1})`);
        return true;
      }
    } catch (error) {
      console.log(`✗ Attempt ${i + 1} failed: ${error.message}`);
      if (i < retries - 1) {
        console.log('Retrying...');
        await page.waitForTimeout(2000);
      }
    }
  }
  throw new Error('Failed to load website after multiple attempts');
}

test('Pos_UI_0001 - Real-time conversion updates', async ({ page }) => {
  await loadWebsite(page);
  
  const inputBox = page.locator('textarea');
  
  // Ensure input box is ready
  await inputBox.waitFor({ state: 'visible', timeout: 5000 });
  
  // Clear any existing content
  await inputBox.click();
  await inputBox.fill('');
  await page.waitForTimeout(300);
  
  // Type text slowly to trigger real-time conversion
  await inputBox.pressSequentially('naan ', { delay: 200 });
  
  // Wait for conversion
  await page.waitForTimeout(1500);
  
  // Check that output has been generated
  const value = await inputBox.inputValue();
  console.log(`UI Test - Input: "naan" → Output: "${value}"`);
  
  // Check if conversion happened (output should be different from input)
  // or contain Tamil characters
  const hasTamilChars = /[\u0B80-\u0BFF]/.test(value);
  const isDifferentFromInput = value !== 'naan ' && value !== 'naan';
  
  expect(value.length).toBeGreaterThan(0);
  expect(hasTamilChars || isDifferentFromInput).toBe(true);
});
