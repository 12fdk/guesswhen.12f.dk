const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Collect all console messages
  const messages = [];
  page.on('console', msg => {
    messages.push({
      type: msg.type(),
      text: msg.text(),
      location: msg.location()
    });
  });
  
  // Collect all requests
  const requests = [];
  page.on('request', req => {
    requests.push({
      url: req.url(),
      method: req.method(),
      resourceType: req.resourceType()
    });
  });
  
  // Collect failed requests
  const failures = [];
  page.on('requestfailed', req => {
    failures.push({
      url: req.url(),
      failure: req.failure().errorText
    });
  });
  
  await page.goto('https://12fdk.github.io/guesswhen.12f.dk/', { 
    waitUntil: 'networkidle' 
  });
  
  await page.waitForTimeout(2000);
  
  console.log('=== CONSOLE MESSAGES ===');
  messages.forEach(msg => {
    console.log(`[${msg.type}] ${msg.text}`);
    if (msg.location) {
      console.log(`  at ${msg.location.url}:${msg.location.lineNumber}`);
    }
  });
  
  console.log('\n=== FAILED REQUESTS ===');
  if (failures.length > 0) {
    failures.forEach(f => {
      console.log(`${f.url}`);
      console.log(`  Error: ${f.failure}`);
    });
  } else {
    console.log('None');
  }
  
  console.log('\n=== ALL REQUESTS ===');
  requests.forEach(r => {
    console.log(`${r.resourceType}: ${r.url}`);
  });
  
  await browser.close();
})();
