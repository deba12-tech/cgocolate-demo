const fs = require('fs');
const path = require('path');

const profilePath = path.join(__dirname, '..', 'data', 'raw', 'profile.json');

if (!fs.existsSync(profilePath)) {
  console.error('profile.json not found');
  process.exit(1);
}

const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));
const item = profile[0] || profile;

if (!item.latestPosts || item.latestPosts.length === 0) {
  console.error('No latestPosts found in profile.json');
  process.exit(1);
}

const url = item.latestPosts[0].displayUrl;
console.log('Testing URL:', url);

async function test() {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.instagram.com/'
      }
    });
    console.log('Status code:', res.status);
    console.log('Content-Type:', res.headers.get('content-type'));
    console.log('Content-Length:', res.headers.get('content-length'));
    
    const text = await res.text();
    console.log('First 200 chars of body:', text.substring(0, 200));
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();
