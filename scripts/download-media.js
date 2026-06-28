const fs = require('fs');
const path = require('path');

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const REFERER = 'https://www.instagram.com/';
const ACCEPT = 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8';

async function downloadFile(url, destPath) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        'Referer': REFERER,
        'Accept': ACCEPT
      }
    });

    if (!res.ok) {
      throw new Error(`HTTP status ${res.status}`);
    }

    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Check if the downloaded content is an HTML page (like Instagram login redirect)
    // HTML usually starts with '<!doctype html' or '<html'
    const preview = buffer.toString('utf8', 0, 50).toLowerCase().trim();
    if (preview.startsWith('<!doctype html') || preview.startsWith('<html') || preview.includes('<head')) {
      throw new Error('Downloaded file is HTML page instead of an image (likely Instagram block/login redirect)');
    }

    fs.writeFileSync(destPath, buffer);
    return true;
  } catch (error) {
    console.error(`  FAIL: ${destPath.split(path.sep).pop()} -> ${error.message}`);
    return false;
  }
}

async function runDownloader() {
  const profilePath = path.join(__dirname, '..', 'data', 'raw', 'profile.json');

  if (!fs.existsSync(profilePath)) {
    console.error(`Profile data file not found at ${profilePath}. Please run scrape first!`);
    process.exit(1);
  }

  const photosDir = path.join(__dirname, '..', 'public', 'photos');
  const videosDir = path.join(__dirname, '..', 'public', 'videos');
  
  // 1. Delete old broken files in public/photos and public/videos
  console.log('Cleaning up existing files in public/photos/ and public/videos/...');
  if (fs.existsSync(photosDir)) {
    fs.readdirSync(photosDir).forEach(file => {
      fs.unlinkSync(path.join(photosDir, file));
    });
  } else {
    fs.mkdirSync(photosDir, { recursive: true });
  }

  if (fs.existsSync(videosDir)) {
    fs.readdirSync(videosDir).forEach(file => {
      fs.unlinkSync(path.join(videosDir, file));
    });
  } else {
    fs.mkdirSync(videosDir, { recursive: true });
  }

  const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));
  const profileItem = profile[0] || profile;

  // 2. Download profile picture
  const pfpUrl = profileItem.profilePicUrlHD || profileItem.profilePicUrl;
  if (pfpUrl) {
    console.log('Downloading profile picture...');
    const pfpDest = path.join(photosDir, 'profile_pic.jpg');
    const ok = await downloadFile(pfpUrl, pfpDest);
    if (ok) console.log('  OK: profile_pic.jpg');
  }

  // 3. Download latest posts from profile's latestPosts array
  const posts = profileItem.latestPosts || [];
  console.log(`Found ${posts.length} posts inside profile.latestPosts.`);

  let photoCount = 0;
  let videoCount = 0;

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const filename = `post_${i}.jpg`;
    
    // Find the correct image URL field (displayUrl or from childPosts / images)
    let imageUrl = post.displayUrl || post.images?.[0] || post.url;
    
    if (!imageUrl && post.childPosts && post.childPosts.length > 0) {
      imageUrl = post.childPosts[0].displayUrl || post.childPosts[0].images?.[0];
    }

    if (!imageUrl) {
      console.log(`  SKIP: post_${i} has no image URL`);
      continue;
    }

    console.log(`Downloading post ${i + 1}/${posts.length} to ${filename}...`);
    const destPath = path.join(photosDir, filename);
    const ok = await downloadFile(imageUrl, destPath);
    if (ok) {
      console.log(`  OK: ${filename}`);
      photoCount++;
    }
  }

  console.log(`\nMedia download completed!`);
  console.log(`Total photos downloaded successfully: ${photoCount}`);
  
  // Verify sizes
  console.log('\nVerifying file sizes in public/photos/:');
  fs.readdirSync(photosDir).forEach(file => {
    const stats = fs.statSync(path.join(photosDir, file));
    const sizeKB = (stats.size / 1024).toFixed(1);
    console.log(`  ${file}: ${sizeKB} KB`);
  });
}

runDownloader();
