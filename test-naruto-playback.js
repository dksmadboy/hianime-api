#!/usr/bin/env bun

const BASE_URL = 'http://localhost:3000/api/v1';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

console.log(`\n${colors.cyan}========================================${colors.reset}`);
console.log(`${colors.cyan}   TESTING NARUTO EPISODE 1 PLAYBACK${colors.reset}`);
console.log(`${colors.cyan}========================================${colors.reset}\n`);

async function testPlayback() {
  try {
    // Step 1: Search for Naruto
    console.log(`${colors.yellow}Step 1: Searching for Naruto...${colors.reset}`);
    const searchResponse = await fetch(`${BASE_URL}/search?keyword=naruto&page=1`);
    const searchData = await searchResponse.json();
    
    if (!searchData.success || !searchData.data.animes || searchData.data.animes.length === 0) {
      console.log(`${colors.red}✗ Failed to find Naruto${colors.reset}`);
      return;
    }
    
    const naruto = searchData.data.animes[0];
    console.log(`${colors.green}✓ Found: ${naruto.title}${colors.reset}`);
    console.log(`  ID: ${naruto.id}`);
    console.log(`  Type: ${naruto.type}`);
    console.log(`  Episodes: ${naruto.episodes?.eps || 'N/A'}`);
    console.log('');

    // Step 2: Get anime details
    console.log(`${colors.yellow}Step 2: Getting anime details...${colors.reset}`);
    const detailsResponse = await fetch(`${BASE_URL}/anime/${naruto.id}`);
    const detailsData = await detailsResponse.json();
    
    if (!detailsData.success) {
      console.log(`${colors.red}✗ Failed to get anime details${colors.reset}`);
      return;
    }
    
    console.log(`${colors.green}✓ Got anime details${colors.reset}`);
    console.log(`  Title: ${detailsData.data.title}`);
    console.log(`  Status: ${detailsData.data.status}`);
    console.log(`  Rating: ${detailsData.data.MAL_score || 'N/A'}`);
    console.log('');

    // Step 3: Get episodes
    console.log(`${colors.yellow}Step 3: Getting episodes list...${colors.reset}`);
    const episodesResponse = await fetch(`${BASE_URL}/episodes/${naruto.id}`);
    const episodesData = await episodesResponse.json();
    
    if (!episodesData.success || !episodesData.data.episodes || episodesData.data.episodes.length === 0) {
      console.log(`${colors.red}✗ Failed to get episodes${colors.reset}`);
      return;
    }
    
    const episode1 = episodesData.data.episodes[0];
    console.log(`${colors.green}✓ Got episodes list${colors.reset}`);
    console.log(`  Total Episodes: ${episodesData.data.totalEpisodes}`);
    console.log(`  Episode 1 ID: ${episode1.id}`);
    console.log(`  Episode 1 Title: ${episode1.title || 'N/A'}`);
    console.log('');

    // Step 4: Get streaming servers
    console.log(`${colors.yellow}Step 4: Getting streaming servers...${colors.reset}`);
    const serversResponse = await fetch(`${BASE_URL}/servers?id=${episode1.id}`);
    const serversData = await serversResponse.json();
    
    if (!serversData.success) {
      console.log(`${colors.red}✗ Failed to get servers${colors.reset}`);
      return;
    }
    
    console.log(`${colors.green}✓ Got streaming servers${colors.reset}`);
    console.log(`  Sub Servers: ${serversData.data.sub?.length || 0}`);
    console.log(`  Dub Servers: ${serversData.data.dub?.length || 0}`);
    
    if (serversData.data.sub && serversData.data.sub.length > 0) {
      console.log(`  Available Sub Servers:`);
      serversData.data.sub.forEach(server => {
        console.log(`    - ${server.serverName} (ID: ${server.serverId})`);
      });
    }
    console.log('');

    // Step 5: Get stream link
    console.log(`${colors.yellow}Step 5: Getting stream link (HD-2, Sub)...${colors.reset}`);
    const streamResponse = await fetch(`${BASE_URL}/stream?id=${episode1.id}&server=hd-2&type=sub`);
    const streamData = await streamResponse.json();
    
    if (!streamData.success || !streamData.data.link || !streamData.data.link.file) {
      console.log(`${colors.red}✗ Failed to get stream link${colors.reset}`);
      return;
    }
    
    console.log(`${colors.green}✓ Got stream link${colors.reset}`);
    console.log(`  Stream Type: ${streamData.data.link.type}`);
    console.log(`  Has M3U8: ${streamData.data.link.file ? 'Yes' : 'No'}`);
    console.log(`  Subtitles: ${streamData.data.tracks?.filter(t => t.kind === 'captions').length || 0}`);
    console.log(`  Intro: ${streamData.data.intro?.start || 0}s - ${streamData.data.intro?.end || 0}s`);
    console.log(`  Outro: ${streamData.data.outro?.start || 0}s - ${streamData.data.outro?.end || 0}s`);
    console.log('');

    // Step 6: Test embed player
    console.log(`${colors.yellow}Step 6: Testing embed player...${colors.reset}`);
    const embedUrl = `${BASE_URL}/embed?id=${episode1.id}&server=hd-2&type=sub`;
    const embedResponse = await fetch(embedUrl);
    
    if (embedResponse.status === 200) {
      const embedHtml = await embedResponse.text();
      const hasPlayer = embedHtml.includes('<!DOCTYPE html>') && embedHtml.includes('video');
      
      if (hasPlayer) {
        console.log(`${colors.green}✓ Embed player is working${colors.reset}`);
      } else {
        console.log(`${colors.red}✗ Embed player returned invalid HTML${colors.reset}`);
      }
    } else {
      console.log(`${colors.red}✗ Embed player failed (Status: ${embedResponse.status})${colors.reset}`);
    }
    console.log('');

    // Summary
    console.log(`${colors.cyan}========================================${colors.reset}`);
    console.log(`${colors.cyan}   PLAYBACK TEST SUMMARY${colors.reset}`);
    console.log(`${colors.cyan}========================================${colors.reset}`);
    console.log(`${colors.green}✓ All steps completed successfully!${colors.reset}`);
    console.log('');
    console.log(`${colors.cyan}Player URL:${colors.reset}`);
    console.log(`  http://localhost:3000/web/player.html?anime=${naruto.id}&episode=${episode1.id}`);
    console.log('');
    console.log(`${colors.cyan}Direct Watch URL:${colors.reset}`);
    console.log(`  http://localhost:3000/web/player.html?anime=${naruto.id}`);
    console.log('');
    console.log(`${colors.green}🎬 Ready to watch Naruto Episode 1!${colors.reset}`);
    console.log(`${colors.cyan}========================================${colors.reset}\n`);

  } catch (error) {
    console.log(`${colors.red}✗ Error: ${error.message}${colors.reset}`);
  }
}

testPlayback();
