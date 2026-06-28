const fs = require('fs');
const path = require('path');

const profilePath = path.join(__dirname, '..', 'data', 'raw', 'profile.json');

if (!fs.existsSync(profilePath)) {
  console.error('profile.json not found');
  process.exit(1);
}

const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));
const item = profile[0] || profile;

const posts = item.latestPosts || [];
console.log(`Total posts: ${posts.length}`);

let videoCount = 0;
posts.forEach((post, i) => {
  const videoUrl = post.videoUrl || post.video_url || post.videoVersions?.[0]?.url;
  
  // Also check childPosts for carousels
  let childVideos = [];
  if (post.childPosts && post.childPosts.length > 0) {
    post.childPosts.forEach((child, j) => {
      if (child.videoUrl || child.video_url) {
        childVideos.push(child.videoUrl || child.video_url);
      }
    });
  }

  if (videoUrl || childVideos.length > 0) {
    videoCount++;
    console.log(`Post ${i} (ID: ${post.id}, shortCode: ${post.shortCode}):`);
    console.log(`  Caption: ${post.caption ? post.caption.substring(0, 60).replace(/\n/g, ' ') : ''}`);
    console.log(`  Type: ${post.type}`);
    if (videoUrl) console.log(`  Main Video URL: ${videoUrl.substring(0, 100)}...`);
    if (childVideos.length > 0) console.log(`  Child Video URLs count: ${childVideos.length}`);
  }
});

console.log(`Total video posts found: ${videoCount}`);
