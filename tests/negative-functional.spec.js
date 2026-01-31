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

// Helper function to type and convert with validation
async function typeAndConvert(page, text) {
  const inputBox = page.locator('textarea');
  
  // Ensure input box is visible and ready
  await inputBox.waitFor({ state: 'visible', timeout: 5000 });
  await inputBox.click();
  await inputBox.fill('');
  await page.waitForTimeout(300);
  
  // Type text using pressSequentially for better compatibility
  await inputBox.pressSequentially(text + ' ', { delay: 100 });
  await page.waitForTimeout(500);
  
  // Delete the extra space
  await page.keyboard.press('Backspace');
  
  // Wait for conversion to complete
  await page.waitForTimeout(1500);
  
  const output = await inputBox.inputValue();
  
  console.log(`Input: "${text}" → Output: "${output}"`);
  return output;
}

// Load website before each test to reduce redundant loading
test.beforeEach(async ({ page }) => {
  await loadWebsite(page);
});

test('Neg_Fun_0001 - Joined words without spaces', async ({ page }) => {
  const output = await typeAndConvert(page, 'naankovilkkupogiren');
  expect(output).toBe('நான கோவிலுக்கு போகிறேன்');
});

test('Neg_Fun_0002 - incorrect word', async ({ page }) => {
  const output = await typeAndConvert(page, 'nan indaikku school poka maatten');
  expect(output).toBe('நான் இண்டைக்கு school போக மாட்டேன்');
});

test('Neg_Fun_0003 - Excessive slang words', async ({ page }) => {
  const output = await typeAndConvert(page, 'bro,enga pora plan?');
  expect(output).toBe('bro,எங்க போற plan? ');
});

test('Neg_Fun_0004 - time with text', async ({ page }) => {
  const output = await typeAndConvert(page, 'nalaikku 11.00 am manikku movie poovam');
  expect(output).toBe('நாளைக்கு 11.00 am மணிக்கு movie போவம்');
});

test('Neg_Fun_0005 - currency with text', async ({ page }) => {
  const output = await typeAndConvert(page, 'naan indaikku Rs.555 க்கு things vaankinnan');
  expect(output).toBe('நான் இண்டைக்கு Rs.555 க்கு things வாங்கின்னான்');
});

test('Neg_Fun_0006 -phone Numbers with text ', async ({ page }) => {
  const output = await typeAndConvert(page, 'indaikku 077 9867543 number lla irunththu call vanththathu');
  expect(output).toBe('இண்டைக்கு 077 9867543 number lla இருந்தது call வந்தது');
});

test('Neg_Fun_0007 - Mixed case with special separators', async ({ page }) => {
  const output = await typeAndConvert(page, 'Naalai enku exam athanaal naan velaikku pokanum');
  expect(output).toBe('நாளை எனக்கு exam அதனால் நான் வேளைக்கு போகணும்');
});


test('Neg_Fun_0008 -past sentence + date', async ({ page }) => {
  const output = await typeAndConvert(page, 'nangkal 30.01.2026 playground poy badminton vilaiyadinom');
  expect(output).toBe('நாங்கள் 30.01.2026 playground  போய் badminton  விளையாடினோம்');
});


test('Neg_Fun_0009 -simple sentence', async ({ page }) => {
  const output = await typeAndConvert(page, 'ippa climate romba nalla irukku ');
  expect(output).toBe('இப்ப climate ரொம்ப நல்ல இருக்கு');
});

test('Neg_Fun_0010 - long sentance', async ({ page }) => {
  const output = await typeAndConvert(page, 'Indaikku juice kudikka kadaikku ponaan. Aana kadai poottu irundhuchu, so vera kadaikku poi paarthom. Aana anga juice illa. So naanga thirumbi unikku vandhittom. Apram canteenlla milk packet vaangi kudichom. Adhukku appuram naanga shop pakkam nadandhu poittom. Anga tea, biscuit vaanginom. Appuram time aagiduchu, so veetukku return vandhittom');
  expect(output).toBe('இண்டைக்கு juice  குடிக்க கடைக்கு போனான். ஆனால் கடை பூட்டு so  வேற கடைக்கு போய் பார்த்தோம். ஆனால் அங்க juice  இல்லை. so நாங்க திரும்பி unikku வந்திட்டம். பிறகு canteenlla  milk  பாக்கெட் வாங்கி குடிச்சம். அதுக்கு பிறகு நாங்க shop  பக்கம் நடந்து போய்ட்டோம் . அங்க tea ,bisket  வாங்கினோம். அப்புறம் time ஆகிடுச்சு, so வீட்டுக்கு return வந்திட்டம்');
});

test('Neg_Fun_0011 - long sentance', async ({ page }) => {
  const output = await typeAndConvert(page, 'Naan bikila porapa oru koduramana accident nadanthadhu. Loory ondu bikil mothi bike vanthvar paranh, suddena roadcross pannina. Avaru turukula sikki, antha idathidale sethidar. Naan antha idathila mayanki villunthidan, bike veesiyadhu. Kannukku kastam aayiduchu, body konjam pain irukku');
  expect(output).toBe('நான் பைக்கில போறப்ப ஒரு கொடூரமான accident நடந்தது. லாரி ஒண்டு பைக்கில் மோதி பைக் வந்தவர் பரந்த், suddena roadcross பண்ணின. அவரு தூக்குல சிக்கி, அந்த இடத்திடல் சோதிடர். நான் அந்த இடத்தில மயங்கி விழுந்திடன், பைக் வீசியது. கண்ணுக்கு  கஷ்டம் ஆயிடுச்சு, body கொஞ்சம் pain இருக்கு.');
});


