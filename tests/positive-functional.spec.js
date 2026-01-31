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
  await page.waitForTimeout(500);
  
  // Remove punctuation temporarily and track it
  let punctuation = '';
  let cleanText = text;
  const lastChar = text.charAt(text.length - 1);
  if (lastChar === '?' || lastChar === '!' || lastChar === '.') {
    punctuation = lastChar;
    cleanText = text.slice(0, -1);
  }
  
  // Split text into words and type word-by-word to trigger conversion
  const words = cleanText.split(' ');
  
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    
    // Type each character of the word
    for (const char of word) {
      await page.keyboard.type(char);
      await page.waitForTimeout(30);
    }
    
    // Add space after every word to trigger conversion
    await page.keyboard.press('Space');
    // Wait for conversion to happen after space
    await page.waitForTimeout(400);
  }
  
  // Remove the trailing space
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(300);
  
  // Add punctuation back if it existed
  if (punctuation) {
    await page.keyboard.type(punctuation);
    await page.waitForTimeout(200);
  }
  
  const output = await inputBox.inputValue();
  
  // Validate that output exists
  if (!output || output.trim() === '') {
    throw new Error('No output received from conversion');
  }
  
  console.log(`Input: "${text}" → Output: "${output}"`);
  return output;
}

// Load website before each test to reduce redundant loading
test.beforeEach(async ({ page }) => {
  await loadWebsite(page);
});

test('Pos_Fun_0001 - Simple sentence daily language', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'naan veetukku pogiren');
  expect(output).toBe('நான் வீட்டுக்கு போகிறேன்');
});

 test('Pos_Fun_0002 - Question sentence', async ({ page }) => {
   await loadWebsite(page);
   const output = await typeAndConvert(page, 'nee enga irukka?');
   expect(output).toBe('நீ எங்க இருக்க?');
 });

 test('Pos_Fun_0003 - Past tense', async ({ page }) => {
   await loadWebsite(page);
   const output = await typeAndConvert(page, 'Naan netru amma voda kathaisan');
   expect(output).toBe('நான் நேற்று அம்மா வோட கதைசன்');
 });

 test('Pos_Fun_0004 - Present tense', async ({ page }) => {
   await loadWebsite(page);
   const output = await typeAndConvert(page, 'naanga ippa kadaikku poyikondu irukkirom');
   expect(output).toBe('நாங்க இப்ப கடைக்கு போய்க்கொண்டு இருக்கிறோம்');
 });

 test('Pos_Fun_0005 - Future tense', async ({ page }) => {
   await loadWebsite(page);
   const output = await typeAndConvert(page, 'neenga nalaikku vaanko');
   expect(output).toBe('நீங்க நாளைக்கு வாங்கோ');
 });

 test('Pos_Fun_0006 - Polite language', async ({ page }) => {
   await loadWebsite(page);
  const output = await typeAndConvert(page, 'thayavu seythu ungaludaiya udamaigalai paathukaapaga vaithu irungal');
  expect(output).toBe('தயவு செய்து உங்களுடைய உடமைகளை பாதுகாப்பாக வைத்து இருங்கள்');
 });

 test('Pos_Fun_0007 - Informal language', async ({ page }) => {
   await loadWebsite(page);
   const output = await typeAndConvert(page, 'dei nalaiku enna seiya poray?');
   expect(output).toBe('டேய் நாளைக்கு என்ன செய்ய போறாய்?');
 });

test('Pos_Fun_0008 - Compound sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'naangal velaikku ponam aanaal velai nadakkavillai');
  expect(output).toBe('நாங்கள் வேலைக்கு போனோம் ஆனால் வேலை நடக்கவில்லை');
});

test('Pos_Fun_0009 - Complex sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'vakuppu mudinja appuram veetadai poovam');
  expect(output).toBe('வகுப்பு முடிஞ்சா அப்புறம் வீடடை போவம்');
});

test('Pos_Fun_0010 - Command sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'neraththukku saappidunkal');
  expect(output).toBe('நேரத்துக்கு சாப்பிடுங்கள்');
});

test('Pos_Fun_0011 - Negative forms', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'indaikku asaivam saappida vendaam');
  expect(output).toBe('இண்டைக்கு அசைவம் சாப்பிட வேண்டாம்');
});

test('Pos_Fun_0012 - Requests', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'intha velaiyai seythu tharuveenkala?');
  expect(output).toBe('இந்த வேலையை செய்து தருவீர்களா?');
});

test('Pos_Fun_0013 - Responses', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'om naan unkalukku uthavi seikiren');
  expect(output).toBe('ஓம் நான் உங்களுக்கு உதவி செய்கிறேன்');
});

test('Pos_Fun_0014 - Singular sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'maraththil oru kili ninru kaththiyathu');
  expect(output).toBe('மரத்தில் ஒரு கிளி நின்று கத்தியது');
});

test('Pos_Fun_0015 - Plural sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'manavargal palar paadasaalaikku sentru kondu irunthanar');
  expect(output).toBe('மாணவர்கள் பலர் பாடசாலைக்கு சென்று கொண்டு இருந்தனர்');
});

test('Pos_Fun_0016 - Exclamation sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'anththa pookkal romba alaka irukkirathu');
  expect(output).toBe('அந்த பூக்கள் ரொம்ப அழகா இருக்கிறது');
});

test('Pos_Fun_0017 - Negative sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'naan padikkamaadden');
  expect(output).toBe('நான் படிக்கமாடடேன்');
});

test('Pos_Fun_0018 - Complex sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'romba mazhi peithathala naan kenuja veedda pokavilai');
  expect(output).toBe('ரொம்ப மழை பெய்ததால் நான் கேனுஜா வீடடை போகவில்லை');
});

test('Pos_Fun_0019 - Family terms', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'en amma kadaikku poy marakkari vaankivanthar');
  expect(output).toBe('என் அம்மா கடைக்கு போய் மரக்கறி வாங்கிவந்தார்');
});

test('Pos_Fun_0020 - Work related', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'naan velai mudisha appram vanththu paakkiran');
  expect(output).toBe('நான் வேலை முடிசா அப்பறம் வந்தது பாக்கிறேன்');
});

test('Pos_Fun_0021 - Question', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'neenga veetla irukka maaddinkala?');
  expect(output).toBe('நீங்க வீட்ல இருக்க மாட்டிங்களா?');
});

test('Pos_Fun_0022 - Education context', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'naalai vakuppil kelvi kekkappadum athanaal naan padikkanum');
  expect(output).toBe('நாளை வகுப்பில் கேள்வி கேட்கப்படும் அதனால் நான் படிக்கணும்');
});

test('Pos_Fun_0023 -future tense', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'kalai vanakam nanbarkale');
  expect(output).toBe('காலை வணக்கம் நண்பர்களே');
});

test('Pos_Fun_0024 - medium sentence', async ({ page }) => {
  await loadWebsite(page);
  const output = await typeAndConvert(page, 'netru pakkaththu kovil ther thiruvilaakku poy anga nei vilakku eththi kumpiden.');
  expect(output).toBe('நேற்று பக்கத்து கோவில் தேர் திருவிழாக்கு போய் அங்க நெய் விளக்கு ஏத்தி கும்பிட்டேன்.');
});

