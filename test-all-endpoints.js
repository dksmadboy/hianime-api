#!/usr/bin/env bun

const BASE_URL = 'http://localhost:3000';
const API_URL = `${BASE_URL}/api/v1`;

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
};

const testResults = {
  passed: 0,
  failed: 0,
  total: 0,
  details: [],
};

async function testEndpoint(name, url, options = {}) {
  const { 
    expectedStatus = 200, 
    checkSuccess = true, 
    isHtml = false,
    method = 'GET',
    category = 'General'
  } = options;
  
  testResults.total++;
  try {
    console.log(`${colors.cyan}[${category}]${colors.reset} ${name}`);
    console.log(`${colors.blue}URL:${colors.reset} ${url}`);
    
    const startTime = Date.now();
    const response = await fetch(url, { method });
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    let data;
    let success = false;
    
    if (isHtml) {
      data = await response.text();
      success = response.status === expectedStatus && data.includes('<!DOCTYPE html>');
    } else {
      data = await response.json();
      success = response.status === expectedStatus && (!checkSuccess || data.success);
    }
    
    if (success) {
      console.log(`${colors.green}✓ PASSED${colors.reset} (${duration}ms) - Status: ${response.status}`);
      testResults.passed++;
      testResults.details.push({ name, status: 'PASSED', duration, category });
    } else {
      console.log(`${colors.red}✗ FAILED${colors.reset} (${duration}ms) - Status: ${response.status}`);
      if (!isHtml) {
        console.log(`${colors.red}Response:${colors.reset}`, JSON.stringify(data, null, 2).substring(0, 300));
      }
      testResults.failed++;
      testResults.details.push({ name, status: 'FAILED', duration, category });
    }
  } catch (error) {
    console.log(`${colors.red}✗ ERROR${colors.reset} - ${error.message}`);
    testResults.failed++;
    testResults.details.push({ name, status: 'ERROR', error: error.message, category });
  }
  console.log('');
}

async function runTests() {
  console.log(`\n${colors.magenta}${'='.repeat(60)}${colors.reset}`);
  console.log(`${colors.magenta}   HIANIME API - COMPREHENSIVE ENDPOINT TESTING${colors.reset}`);
  console.log(`${colors.magenta}${'='.repeat(60)}${colors.reset}\n`);

  // ===== CORE ENDPOINTS =====
  console.log(`${colors.yellow}>>> CORE ENDPOINTS${colors.reset}\n`);
  
  await testEndpoint('Root Swagger UI', `${BASE_URL}/`, { 
    isHtml: true, 
    category: 'Core' 
  });
  
  await testEndpoint('API Documentation JSON', `${BASE_URL}/docs`, { 
    checkSuccess: false, 
    category: 'Core' 
  });
  
  await testEndpoint('Health Check', `${BASE_URL}/ping`, { 
    checkSuccess: false, 
    category: 'Core' 
  });
  
  await testEndpoint('UI Info', `${BASE_URL}/ui`, { 
    checkSuccess: false, 
    category: 'Core' 
  });

  // ===== HOME & SCHEDULES =====
  console.log(`${colors.yellow}>>> HOME & SCHEDULES${colors.reset}\n`);
  
  await testEndpoint('Home Page', `${API_URL}/home`, { category: 'Home' });
  await testEndpoint('Schedules (7 days)', `${API_URL}/schedules`, { category: 'Schedule' });
  await testEndpoint('Schedules with Date', `${API_URL}/schedules?date=2024-01-01`, { category: 'Schedule' });
  await testEndpoint('Next Episode Schedule', `${API_URL}/schedule/next/one-piece-100`, { category: 'Schedule' });

  // ===== ANIME DETAILS =====
  console.log(`${colors.yellow}>>> ANIME DETAILS${colors.reset}\n`);
  
  await testEndpoint('Anime Details - Steins Gate', `${API_URL}/anime/steins-gate-3`, { category: 'Details' });
  await testEndpoint('Anime Details - One Piece', `${API_URL}/anime/one-piece-100`, { category: 'Details' });

  // ===== LIST PAGES =====
  console.log(`${colors.yellow}>>> LIST PAGES${colors.reset}\n`);
  
  await testEndpoint('Top Airing', `${API_URL}/animes/top-airing?page=1`, { category: 'Lists' });
  await testEndpoint('Most Popular', `${API_URL}/animes/most-popular?page=1`, { category: 'Lists' });
  await testEndpoint('Most Favorite', `${API_URL}/animes/most-favorite?page=1`, { category: 'Lists' });
  await testEndpoint('Completed', `${API_URL}/animes/completed?page=1`, { category: 'Lists' });
  await testEndpoint('Recently Added', `${API_URL}/animes/recently-added?page=1`, { category: 'Lists' });
  await testEndpoint('Recently Updated', `${API_URL}/animes/recently-updated?page=1`, { category: 'Lists' });
  await testEndpoint('Top Upcoming', `${API_URL}/animes/top-upcoming?page=1`, { category: 'Lists' });

  // ===== CATEGORY LISTS =====
  console.log(`${colors.yellow}>>> CATEGORY LISTS${colors.reset}\n`);
  
  await testEndpoint('Subbed Anime', `${API_URL}/animes/subbed-anime?page=1`, { category: 'Categories' });
  await testEndpoint('Dubbed Anime', `${API_URL}/animes/dubbed-anime?page=1`, { category: 'Categories' });
  await testEndpoint('Movies', `${API_URL}/animes/movie?page=1`, { category: 'Categories' });
  await testEndpoint('TV Series', `${API_URL}/animes/tv?page=1`, { category: 'Categories' });
  await testEndpoint('OVA', `${API_URL}/animes/ova?page=1`, { category: 'Categories' });
  await testEndpoint('ONA', `${API_URL}/animes/ona?page=1`, { category: 'Categories' });
  await testEndpoint('Special', `${API_URL}/animes/special?page=1`, { category: 'Categories' });

  // ===== GENRE & PRODUCER =====
  console.log(`${colors.yellow}>>> GENRE & PRODUCER${colors.reset}\n`);
  
  await testEndpoint('All Genres', `${API_URL}/genres`, { category: 'Genre' });
  await testEndpoint('Genre - Action', `${API_URL}/animes/genre/action?page=1`, { category: 'Genre' });
  await testEndpoint('Genre - Fantasy', `${API_URL}/animes/genre/fantasy?page=1`, { category: 'Genre' });
  await testEndpoint('Producer - Bones', `${API_URL}/animes/producer/bones?page=1`, { category: 'Producer' });
  await testEndpoint('Producer - MAPPA', `${API_URL}/animes/producer/mappa?page=1`, { category: 'Producer' });
  await testEndpoint('AZ List - A', `${API_URL}/animes/az-list/a?page=1`, { category: 'AZ List' });
  await testEndpoint('AZ List - All', `${API_URL}/animes/az-list/all?page=1`, { category: 'AZ List' });

  // ===== SEARCH =====
  console.log(`${colors.yellow}>>> SEARCH${colors.reset}\n`);
  
  await testEndpoint('Search - Naruto', `${API_URL}/search?keyword=naruto&page=1`, { category: 'Search' });
  await testEndpoint('Search - One Piece', `${API_URL}/search?keyword=one+piece&page=1`, { category: 'Search' });
  await testEndpoint('Search Suggestions', `${API_URL}/suggestion?keyword=one`, { category: 'Search' });
  await testEndpoint('Search Suggestions - Attack', `${API_URL}/suggestion?keyword=attack`, { category: 'Search' });

  // ===== FILTER =====
  console.log(`${colors.yellow}>>> FILTER${colors.reset}\n`);
  
  await testEndpoint('Filter Options', `${API_URL}/filter/options`, { category: 'Filter' });
  await testEndpoint('Filter - TV Currently Airing', `${API_URL}/filter?type=tv&status=currently_airing&page=1`, { category: 'Filter' });
  await testEndpoint('Filter - Action + Fantasy', `${API_URL}/filter?genres=action,fantasy&page=1`, { category: 'Filter' });
  await testEndpoint('Filter - Movies High Score', `${API_URL}/filter?type=movie&score=great&sort=score&page=1`, { category: 'Filter' });

  // ===== CHARACTERS =====
  console.log(`${colors.yellow}>>> CHARACTERS${colors.reset}\n`);
  
  await testEndpoint('Anime Characters', `${API_URL}/characters/steins-gate-3?page=1`, { category: 'Characters' });
  await testEndpoint('Character Detail', `${API_URL}/character/character:okabe-rintarou-1`, { category: 'Characters' });

  // ===== EPISODES & STREAMING =====
  console.log(`${colors.yellow}>>> EPISODES & STREAMING${colors.reset}\n`);
  
  await testEndpoint('Anime Episodes', `${API_URL}/episodes/steins-gate-3`, { category: 'Episodes' });
  await testEndpoint('Episode Servers', `${API_URL}/servers?id=steins-gate-3?ep=213`, { category: 'Streaming' });
  await testEndpoint('Streaming Links - HD-1', `${API_URL}/stream?id=steins-gate-3?ep=213&server=hd-1&type=sub`, { category: 'Streaming' });
  await testEndpoint('Streaming Links - HD-2', `${API_URL}/stream?id=steins-gate-3?ep=213&server=hd-2&type=sub`, { category: 'Streaming' });

  // ===== EMBED & PROXY =====
  console.log(`${colors.yellow}>>> EMBED & PROXY${colors.reset}\n`);
  
  await testEndpoint('Embed Player (Path Params)', `${API_URL}/embed/hd-2/steins-gate-3?ep=213/sub`, { 
    isHtml: true, 
    category: 'Embed' 
  });
  
  await testEndpoint('Embed Player (Query Params)', `${API_URL}/embed?id=steins-gate-3?ep=213&server=hd-2&type=sub`, { 
    isHtml: true, 
    category: 'Embed' 
  });
  
  await testEndpoint('Proxy OPTIONS', `${API_URL}/proxy`, { 
    method: 'OPTIONS',
    expectedStatus: 204,
    checkSuccess: false,
    category: 'Proxy' 
  });

  // ===== NEWS & COMMUNITY =====
  console.log(`${colors.yellow}>>> NEWS & COMMUNITY${colors.reset}\n`);
  
  await testEndpoint('Anime News', `${API_URL}/news`, { category: 'News' });
  await testEndpoint('Watch2gether Rooms', `${API_URL}/watch2gether`, { category: 'Community' });
  await testEndpoint('Random Anime', `${API_URL}/random`, { category: 'Random' });

  // ===== SUMMARY =====
  console.log(`\n${colors.magenta}${'='.repeat(60)}${colors.reset}`);
  console.log(`${colors.magenta}   TEST SUMMARY${colors.reset}`);
  console.log(`${colors.magenta}${'='.repeat(60)}${colors.reset}\n`);
  
  console.log(`${colors.green}✓ Passed:${colors.reset} ${testResults.passed}/${testResults.total}`);
  console.log(`${colors.red}✗ Failed:${colors.reset} ${testResults.failed}/${testResults.total}`);
  
  const successRate = ((testResults.passed / testResults.total) * 100).toFixed(2);
  const color = successRate >= 90 ? colors.green : successRate >= 70 ? colors.yellow : colors.red;
  console.log(`${color}Success Rate: ${successRate}%${colors.reset}\n`);

  // Category breakdown
  const categories = {};
  testResults.details.forEach(test => {
    if (!categories[test.category]) {
      categories[test.category] = { passed: 0, failed: 0, total: 0 };
    }
    categories[test.category].total++;
    if (test.status === 'PASSED') {
      categories[test.category].passed++;
    } else {
      categories[test.category].failed++;
    }
  });

  console.log(`${colors.cyan}Category Breakdown:${colors.reset}`);
  Object.entries(categories).forEach(([category, stats]) => {
    const rate = ((stats.passed / stats.total) * 100).toFixed(0);
    const statusColor = stats.failed === 0 ? colors.green : colors.yellow;
    console.log(`  ${statusColor}${category}:${colors.reset} ${stats.passed}/${stats.total} (${rate}%)`);
  });

  console.log(`\n${colors.magenta}${'='.repeat(60)}${colors.reset}\n`);

  process.exit(testResults.failed > 0 ? 1 : 0);
}

runTests();
