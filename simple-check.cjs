const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://12fdk.github.io/guesswhen.12f.dk/', { 
    waitUntil: 'networkidle' 
  });
  
  // Check if main elements exist
  const checks = {
    'Logo exists': await page.locator('.logo').count() > 0,
    'Hero section exists': await page.locator('.hero').count() > 0,
    'Features section exists': await page.locator('.features').count() > 0,
    'App mockup image loaded': await page.locator('.mockup-image').count() > 0,
    'Feature cards exist': await page.locator('.feature-card').count() >= 4,
    'Final CTA exists': await page.locator('.final-cta').count() > 0,
  };
  
  console.log('=== ELEMENT CHECKS ===');
  Object.entries(checks).forEach(([name, result]) => {
    console.log(`${result ? '✓' : '✗'} ${name}`);
  });
  
  // Check image loading
  const imgSrc = await page.locator('.mockup-image').getAttribute('src');
  console.log(`\nImage src: ${imgSrc}`);
  
  const imgVisible = await page.locator('.mockup-image').isVisible();
  console.log(`Image visible: ${imgVisible}`);
  
  // Check computed styles
  const bgColor = await page.locator('body').evaluate(el => 
    window.getComputedStyle(el).backgroundColor
  );
  console.log(`\nBody background color: ${bgColor}`);
  
  const logoText = await page.locator('.logo').textContent();
  console.log(`Logo text: ${logoText}`);
  
  await browser.close();
})();
