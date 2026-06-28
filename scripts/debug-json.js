const fs = require('fs');
const path = require('path');

const postsPath = path.join(__dirname, '..', 'data', 'raw', 'posts.json');
const profilePath = path.join(__dirname, '..', 'data', 'raw', 'profile.json');

console.log('--- PROFILE FILE CHECK ---');
if (fs.existsSync(profilePath)) {
  const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));
  console.log('Type of profile:', Array.isArray(profile) ? 'Array' : typeof profile);
  const item = Array.isArray(profile) ? profile[0] : profile;
  console.log('Profile keys:', Object.keys(item));
  if (item.latestPosts) {
    console.log('Found latestPosts, count:', item.latestPosts.length);
    console.log('First latestPost keys:', Object.keys(item.latestPosts[0]));
    console.log('First latestPost displayUrl:', item.latestPosts[0].displayUrl);
  }
} else {
  console.log('profile.json not found');
}

console.log('\n--- POSTS FILE CHECK ---');
if (fs.existsSync(postsPath)) {
  const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
  console.log('Type of posts:', Array.isArray(posts) ? 'Array' : typeof posts);
  console.log('Posts count:', posts.length);
  const validPosts = posts.filter(p => !p.error);
  console.log('Valid posts count (no error):', validPosts.length);
  if (validPosts.length > 0) {
    console.log('First valid post keys:', Object.keys(validPosts[0]));
    console.log('First valid post displayUrl:', validPosts[0].displayUrl);
    console.log('First valid post images:', validPosts[0].images);
    console.log('First valid post childPosts:', validPosts[0].childPosts);
  } else {
    console.log('No valid posts found in posts.json, showing keys of first entry:', Object.keys(posts[0]));
  }
} else {
  console.log('posts.json not found');
}
