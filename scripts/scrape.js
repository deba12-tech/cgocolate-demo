const fs = require('fs');
const path = require('path');

// Helper to parse .env.local file
function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) {
    console.error('.env.local file not found!');
    process.exit(1);
  }
  const content = fs.readFileSync(envPath, 'utf8');
  const env = {};
  content.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const parts = trimmed.split('=');
    const key = parts[0].trim();
    const val = parts.slice(1).join('=').trim();
    env[key] = val;
  });
  return env;
}

const env = loadEnv();
const APIFY_TOKEN = env.APIFY_TOKEN;
const INSTAGRAM_URL = env.NEXT_PUBLIC_INSTAGRAM_URL;

if (!APIFY_TOKEN) {
  console.error('APIFY_TOKEN is missing in env!');
  process.exit(1);
}

if (!INSTAGRAM_URL) {
  console.error('NEXT_PUBLIC_INSTAGRAM_URL is missing in env!');
  process.exit(1);
}

// Extract username
// e.g. https://www.instagram.com/anmico_chocolates?igsh=MW5yc2FyeHBmYWNkOQ%3D%3D -> anmico_chocolates
const urlObj = new URL(INSTAGRAM_URL);
const username = urlObj.pathname.split('/').filter(Boolean)[0];

if (!username) {
  console.error('Could not extract username from Instagram URL:', INSTAGRAM_URL);
  process.exit(1);
}

console.log(`Starting scrape for Instagram username: "${username}"...`);

async function runScraper() {
  // Ensure data/raw directory exists
  const rawDir = path.join(__dirname, '..', 'data', 'raw');
  fs.mkdirSync(rawDir, { recursive: true });

  try {
    // 1. Scrape Profile
    console.log('Scraping Instagram profile info...');
    const profileRes = await fetch(
      'https://api.apify.com/v2/acts/apify~instagram-profile-scraper/run-sync-get-dataset-items',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${APIFY_TOKEN}`
        },
        body: JSON.stringify({ usernames: [username] })
      }
    );

    if (!profileRes.ok) {
      const errText = await profileRes.text();
      throw new Error(`Profile scrape failed with status ${profileRes.status}: ${errText}`);
    }

    const profileData = await profileRes.json();
    fs.writeFileSync(
      path.join(rawDir, 'profile.json'),
      JSON.stringify(profileData, null, 2),
      'utf8'
    );
    console.log('Profile scrape successfully saved to data/raw/profile.json');

    // 2. Scrape Posts
    console.log('Scraping Instagram posts and reels...');
    // We clean the URL to ensure it is in the format expected by the scraper
    const cleanProfileUrl = `https://www.instagram.com/${username}/`;
    const postsRes = await fetch(
      'https://api.apify.com/v2/acts/apify~instagram-scraper/run-sync-get-dataset-items',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${APIFY_TOKEN}`
        },
        body: JSON.stringify({
          directUrls: [cleanProfileUrl],
          resultsType: 'posts',
          resultsLimit: 30
        })
      }
    );

    if (!postsRes.ok) {
      const errText = await postsRes.text();
      throw new Error(`Posts scrape failed with status ${postsRes.status}: ${errText}`);
    }

    const postsData = await postsRes.json();
    fs.writeFileSync(
      path.join(rawDir, 'posts.json'),
      JSON.stringify(postsData, null, 2),
      'utf8'
    );
    console.log('Posts scrape successfully saved to data/raw/posts.json');
    console.log('Scrape operations completed successfully.');

  } catch (error) {
    console.error('Error during scrape execution:', error.message);
    process.exit(1);
  }
}

runScraper();
