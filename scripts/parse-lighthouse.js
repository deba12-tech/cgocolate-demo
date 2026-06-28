const fs = require('fs');
const path = require('path');

const reportPath = path.join(__dirname, '..', 'lighthouse-report.json');

if (!fs.existsSync(reportPath)) {
  console.error(`Lighthouse report not found at ${reportPath}`);
  process.exit(1);
}

try {
  const data = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  
  const categories = data.categories || {};
  console.log('--- LIGHTHOUSE MOBILE SCORES ---');
  Object.keys(categories).forEach(key => {
    const score = categories[key].score * 100;
    console.log(`${categories[key].title}: ${score.toFixed(0)}/100`);
  });
  console.log('--------------------------------');

} catch (error) {
  console.error('Error parsing Lighthouse report:', error.message);
  process.exit(1);
}
