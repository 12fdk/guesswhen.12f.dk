const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log('Navigating to site...');
  await page.goto('https://12fdk.github.io/guesswhen.12f.dk/', { 
    waitUntil: 'networkidle',
    timeout: 30000 
  });
  
  console.log('Taking screenshot...');
  await page.screenshot({ 
    path: 'site-screenshot.png', 
    fullPage: true 
  });
  
  // Check for console errors
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  
  // Check for failed requests
  const failedRequests = [];
  page.on('requestfailed', request => {
    failedRequests.push({
      url: request.url(),
      failure: request.failure().errorText
    });
  });
  
  await page.waitForTimeout(3000);
  
  console.log('\n=== CONSOLE ERRORS ===');
  if (errors.length > 0) {
    errors.forEach(err => console.log(err));
  } else {
    console.log('None');
  }
  
  console.log('\n=== FAILED REQUESTS ===');
  if (failedRequests.length > 0) {
    failedRequests.forEach(req => {
      console.log(`${req.url}: ${req.failure}`);
    });
  } else {
    console.log('None');
  }
  
  await browser.close();
})();
