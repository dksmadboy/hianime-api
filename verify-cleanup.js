#!/usr/bin/env bun

const BASE_URL = 'http://localhost:3000';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

console.log(`\n${colors.cyan}========================================${colors.reset}`);
console.log(`${colors.cyan}   CLEANUP VERIFICATION TEST${colors.reset}`);
console.log(`${colors.cyan}========================================${colors.reset}\n`);

async function testEndpoint(name, url, expectedStatus, shouldExist = false) {
  try {
    const response = await fetch(url, { redirect: 'manual' });
    const status = response.status;
    
    const passed = status === expectedStatus;
    const icon = passed ? '✓' : '✗';
    const color = passed ? colors.green : colors.red;
    
    console.log(`${color}${icon}${colors.reset} ${name}`);
    console.log(`  URL: ${url}`);
    console.log(`  Expected: ${expectedStatus}, Got: ${status}`);
    console.log(`  Status: ${passed ? 'PASS' : 'FAIL'}`);
    console.log('');
    
    return passed;
  } catch (error) {
    console.log(`${colors.red}✗${colors.reset} ${name}`);
    console.log(`  Error: ${error.message}`);
    console.log('');
    return false;
  }
}

async function runTests() {
  let passed = 0;
  let failed = 0;
  
  console.log(`${colors.yellow}Testing Removed Endpoints (Should return 404):${colors.reset}\n`);
  
  if (await testEndpoint('1. /docs endpoint', `${BASE_URL}/docs`, 404)) passed++; else failed++;
  if (await testEndpoint('2. /ping endpoint', `${BASE_URL}/ping`, 404)) passed++; else failed++;
  if (await testEndpoint('3. /ui endpoint', `${BASE_URL}/ui`, 404)) passed++; else failed++;
  
  console.log(`${colors.yellow}Testing Redirects:${colors.reset}\n`);
  
  if (await testEndpoint('4. Root / redirects', `${BASE_URL}/`, 302)) passed++; else failed++;
  if (await testEndpoint('5. /web redirects', `${BASE_URL}/web`, 302)) passed++; else failed++;
  if (await testEndpoint('6. /api redirects', `${BASE_URL}/api`, 302)) passed++; else failed++;
  
  console.log(`${colors.yellow}Testing Working Endpoints:${colors.reset}\n`);
  
  if (await testEndpoint('7. Frontend /web/index.html', `${BASE_URL}/web/index.html`, 200, true)) passed++; else failed++;
  if (await testEndpoint('8. API /api/v1/home', `${BASE_URL}/api/v1/home`, 200, true)) passed++; else failed++;
  if (await testEndpoint('9. API /api/v1/genres', `${BASE_URL}/api/v1/genres`, 200, true)) passed++; else failed++;
  
  console.log(`${colors.cyan}========================================${colors.reset}`);
  console.log(`${colors.cyan}   RESULTS${colors.reset}`);
  console.log(`${colors.cyan}========================================${colors.reset}`);
  console.log(`${colors.green}Passed: ${passed}/9${colors.reset}`);
  console.log(`${colors.red}Failed: ${failed}/9${colors.reset}`);
  
  const successRate = ((passed / 9) * 100).toFixed(2);
  const rateColor = successRate === '100.00' ? colors.green : colors.yellow;
  console.log(`${rateColor}Success Rate: ${successRate}%${colors.reset}`);
  console.log(`${colors.cyan}========================================${colors.reset}\n`);
  
  if (failed === 0) {
    console.log(`${colors.green}✅ All cleanup verification tests passed!${colors.reset}\n`);
    console.log(`${colors.cyan}Summary:${colors.reset}`);
    console.log(`  • Swagger UI removed ✓`);
    console.log(`  • /docs endpoint removed ✓`);
    console.log(`  • /ping endpoint removed ✓`);
    console.log(`  • /ui endpoint removed ✓`);
    console.log(`  • Root redirects to frontend ✓`);
    console.log(`  • API endpoints working ✓`);
    console.log('');
  } else {
    console.log(`${colors.red}❌ Some tests failed. Please review the output above.${colors.reset}\n`);
  }
  
  process.exit(failed > 0 ? 1 : 0);
}

runTests();
