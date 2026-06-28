const fs = require('fs');
const path = require('path');

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
const REFERER = 'https://www.instagram.com/';

async function downloadFile(url, destPath) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        'Referer': REFERER
      }
    });

    if (!res.ok) {
      throw new Error(`HTTP status ${res.status}`);
    }

    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Verify it is not HTML
    const preview = buffer.toString('utf8', 0, 50).toLowerCase().trim();
    if (preview.startsWith('<!doctype html') || preview.startsWith('<html') || preview.includes('<head')) {
      throw new Error('Downloaded file is HTML page instead of a video (likely Instagram block/login redirect)');
    }

    fs.writeFileSync(destPath, buffer);
    return true;
  } catch (error) {
    console.error(`  FAIL: ${destPath.split(path.sep).pop()} -> ${error.message}`);
    return false;
  }
}

async function runVideoDownloader() {
  const profilePath = path.join(__dirname, '..', 'data', 'raw', 'profile.json');

  if (!fs.existsSync(profilePath)) {
    console.error(`Profile data file not found at ${profilePath}`);
    process.exit(1);
  }

  const videosDir = path.join(__dirname, '..', 'public', 'videos');
  
  // Create directory if not exists
  if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir, { recursive: true });
  } else {
    // Delete existing files in public/videos
    fs.readdirSync(videosDir).forEach(file => {
      fs.unlinkSync(path.join(videosDir, file));
    });
  }

  const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));
  const profileItem = profile[0] || profile;
  const posts = profileItem.latestPosts || [];

  let downloadedCount = 0;

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    
    // Find video URL
    let videoUrl = post.videoUrl || post.video_url || post.videoVersions?.[0]?.url;
    
    // Check child posts if sidecar
    if (!videoUrl && post.childPosts && post.childPosts.length > 0) {
      const childWithVideo = post.childPosts.find(c => c.videoUrl || c.video_url);
      if (childWithVideo) {
        videoUrl = childWithVideo.videoUrl || childWithVideo.video_url;
      }
    }

    if (videoUrl) {
      const filename = `post_${i}.mp4`;
      const destPath = path.join(videosDir, filename);
      console.log(`Downloading video for post ${i} (ID: ${post.id}) to ${filename}...`);
      
      const ok = await downloadFile(videoUrl, destPath);
      if (ok) {
        console.log(`  OK: ${filename}`);
        downloadedCount++;
      }
    }
  }

  console.log(`\nVideo download completed!`);
  console.log(`Successfully downloaded ${downloadedCount} videos.`);
  
  // Verify sizes
  console.log('\nVerifying video file sizes in public/videos/:');
  fs.readdirSync(videosDir).forEach(file => {
    const stats = fs.statSync(path.join(videosDir, file));
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`  ${file}: ${sizeMB} MB`);
  });
}

runVideoDownloader();
