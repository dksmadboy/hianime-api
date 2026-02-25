#!/usr/bin/env bun

const BASE_URL = 'http://localhost:3000/api/v1';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

const testResults = {
  passed: 0,
  failed: 0,
  total: 0,
};

async function testEndpoint(name, url, expectedStatus = 200) {
  testResults.total++;
  try {
    console.log(`${colors.cyan}Testing:${colors.reset} ${name}`);
    console.log(`${colors.blue}URL:${colors.reset} ${url}`);
    
    const startTime = Date.now();
    const response = await fetch(url);
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    const data = await response.json();
    
    if (response.status === expectedStatus && data.success) {
      console.log(`${colors.green}✓ PASSED${colors.reset} (${duration}ms)`);
      console.log(`${colors.green}Status:${colors.reset} ${response.status}`);
      testResults.passed++;
    } else {
      console.log(`${colors.red}✗ FAILED${colors.reset} (${duration}ms)`);
      console.log(`${colors.red}Status:${colors.reset} ${response.status}`);
      console.log(`${colors.red}Response:${colors.reset}`, JSON.stringify(data, null, 2).substring(0, 200));
      testResults.failed++;
    }
  } catch (error) {
    console.log(`${colors.red}✗ ERROR${colors.reset}`);
    console.log(`${colors.red}Error:${colors.reset} ${error.message}`);
    testResults.failed++;
  }
  console.log('---');
}

async function runTests() {
  console.log(`\n${colors.cyan}========================================${colors.reset}`);
  console.log(`${colors.cyan}   HIANIME API ENDPOINT TESTING${colors.reset}`);
  console.log(`${colors.cyan}========================================${colors.reset}\n`);

  // 1. Documentation
  await testEndpoint('Documentation', `${BASE_URL}/`);

  // 2. Home Page
  await testEndpoint('Home Page', `${BASE_URL}/home`);

  // 3. Schedules
  await testEndpoint('Schedules (7 days)', `${BASE_URL}/schedules`);
  await testEndpoint('Schedules with date', `${BASE_URL}/schedules?date=2024-01-01`);

  // 4. Next Episode Schedule
  await testEndpoint('Next Episode Schedule', `${BASE_URL}/schedule/next/one-piece-100`);

  // 5. Anime Details
  await testEndpoint('Anime Details', `${BASE_URL}/anime/steins-gate-3`);

  // 6. List Pages
  await testEndpoint('Top Airing', `${BASE_URL}/animes/top-airing?page=1`);
  await testEndpoint('Most Popular', `${BASE_URL}/animes/most-popular?page=1`);
  await testEndpoint('Most Favorite', `${BASE_URL}/animes/most-favorite?page=1`);
  await testEndpoint('Completed', `${BASE_URL}/animes/completed?page=1`);
  await testEndpoint('Recently Added', `${BASE_URL}/animes/recently-added?page=1`);
  await testEndpoint('Recently Updated', `${BASE_URL}/animes/recently-updated?page=1`);
  await testEndpoint('Top Upcoming', `${BASE_URL}/animes/top-upcoming?page=1`);

  // 7. Category Lists
  await testEndpoint('Subbed Anime', `${BASE_URL}/animes/subbed-anime?page=1`);
  await testEndpoint('Dubbed Anime', `${BASE_URL}/animes/dubbed-anime?page=1`);
  await testEndpoint('Movies', `${BASE_URL}/animes/movie?page=1`);
  await testEndpoint('TV Series', `${BASE_URL}/animes/tv?page=1`);
  await testEndpoint('OVA', `${BASE_URL}/animes/ova?page=1`);
  await testEndpoint('ONA', `${BASE_URL}/animes/ona?page=1`);
  await testEndpoint('Special', `${BASE_URL}/animes/special?page=1`);

  // 8. Genre & Producer
  await testEndpoint('Genre - Action', `${BASE_URL}/animes/genre/action?page=1`);
  await testEndpoint('Producer - Bones', `${BASE_URL}/animes/producer/bones?page=1`);
  await testEndpoint('AZ List - A', `${BASE_URL}/animes/az-list/a?page=1`);

  // 9. Search
  await testEndpoint('Search', `${BASE_URL}/search?keyword=naruto&page=1`);
  await testEndpoint('Search Suggestions', `${BASE_URL}/suggestion?keyword=one`);

  // 10. Filter
  await testEndpoint('Filter Options', `${BASE_URL}/filter/options`);
  await testEndpoint('Filter Anime', `${BASE_URL}/filter?type=tv&status=currently_airing&page=1`);

  // 11. Genres
  await testEndpoint('All Genres', `${BASE_URL}/genres`);

  // 12. Characters
  await testEndpoint('Anime Characters', `${BASE_URL}/characters/steins-gate-3?page=1`);
  await testEndpoint('Character Detail', `${BASE_URL}/character/character:okabe-rintarou-1`);

  // 13. Episodes
  await testEndpoint('Anime Episodes', `${BASE_URL}/episodes/steins-gate-3`);

  // 14. Servers
  await testEndpoint('Episode Servers', `${BASE_URL}/servers?id=steins-gate-3?ep=213`);

  // 15. Stream
  await testEndpoint('Streaming Links', `${BASE_URL}/stream?id=steins-gate-3?ep=213&server=hd-1&type=sub`);

  // 16. News
  await testEndpoint('Anime News', `${BASE_URL}/news`);

  // 17. Watch2gether
  await testEndpoint('Watch2gether Rooms', `${BASE_URL}/watch2gether`);

  // 18. Random
  await testEndpoint('Random Anime', `${BASE_URL}/random`);

  // Summary
  console.log(`\n${colors.cyan}========================================${colors.reset}`);
  console.log(`${colors.cyan}   TEST SUMMARY${colors.reset}`);
  console.log(`${colors.cyan}========================================${colors.reset}`);
  console.log(`${colors.green}Passed:${colors.reset} ${testResults.passed}/${testResults.total}`);
  console.log(`${colors.red}Failed:${colors.reset} ${testResults.failed}/${testResults.total}`);
  
  const successRate = ((testResults.passed / testResults.total) * 100).toFixed(2);
  console.log(`${colors.yellow}Success Rate:${colors.reset} ${successRate}%`);
  console.log(`${colors.cyan}========================================${colors.reset}\n`);

  process.exit(testResults.failed > 0 ? 1 : 0);
}

runTests();
