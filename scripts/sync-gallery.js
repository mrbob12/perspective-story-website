/* eslint-disable */
const fs = require('fs');
const path = require('path');

const galleryDir = path.join(__dirname, '../public/images/new-gallery');
const outputJsonPath = path.join(__dirname, '../app/components/gallery-data.json');

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(filePath));
    } else {
      results.push(filePath);
    }
  });
  return results;
}

const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function main() {
  if (!fs.existsSync(galleryDir)) {
    console.error('Gallery directory does not exist.');
    process.exit(1);
  }

  const allFiles = walk(galleryDir);
  console.log(`Found ${allFiles.length} total files in gallery folder.`);

  const portfolioItems = [];
  let idCounter = 1;

  const categoryCounters = {
    bride: 1,
    groom: 1,
    couple: 1,
    candid: 1,
    commercial: 1,
    prewedding: 1
  };

  const gridStyles = [
    'col-span-1 row-span-1 aspect-square',
    'col-span-1 row-span-2 aspect-[3/4]',
    'col-span-1 row-span-1 aspect-square',
    'col-span-1 row-span-1 aspect-square',
    'col-span-1 row-span-2 aspect-[3/4]'
  ];

  allFiles.forEach((absolutePath) => {
    const ext = path.extname(absolutePath).toLowerCase();
    if (!imageExtensions.has(ext)) return;

    // Relative web URL
    const relativeToPublic = path.relative(path.join(__dirname, '../public'), absolutePath);
    const src = '/' + relativeToPublic.replace(/\\/g, '/');

    const pathParts = absolutePath.split(path.sep);
    const lowerParts = pathParts.map(p => p.toLowerCase());

    let category = 'Weddings';
    let title = '';
    let location = 'Nagpur';
    let itemStyle = 'col-span-1 row-span-1 aspect-square';

    if (lowerParts.includes('prewedding') || lowerParts.includes('mayur prewedding')) {
      category = 'Pre-Weddings';
      title = `Pre-Wedding Romance #${categoryCounters.prewedding++}`;
      location = 'Goa';
      itemStyle = gridStyles[(categoryCounters.prewedding - 2) % gridStyles.length];
    } else if (lowerParts.includes('couple')) {
      category = 'Pre-Weddings';
      title = `Couple Story #${categoryCounters.couple++}`;
      location = 'Lonavala';
      itemStyle = gridStyles[(categoryCounters.couple - 2) % gridStyles.length];
    } else if (lowerParts.includes('bride')) {
      category = 'Portraits';
      title = `Bridal Portrait #${categoryCounters.bride++}`;
      location = 'Pune';
      itemStyle = gridStyles[(categoryCounters.bride - 2) % gridStyles.length];
    } else if (lowerParts.includes('groom')) {
      category = 'Portraits';
      title = `Groom Portrait #${categoryCounters.groom++}`;
      location = 'Mumbai';
      itemStyle = gridStyles[(categoryCounters.groom - 2) % gridStyles.length];
    } else if (lowerParts.includes('candid')) {
      category = 'Weddings';
      title = `Candid Moment #${categoryCounters.candid++}`;
      location = 'Jaipur';
      itemStyle = gridStyles[(categoryCounters.candid - 2) % gridStyles.length];
    } else if (lowerParts.includes('commercial') || lowerParts.includes('food & cafe')) {
      category = 'Commercial';
      title = `Commercial Editorial #${categoryCounters.commercial++}`;
      location = 'Mumbai';
      itemStyle = gridStyles[(categoryCounters.commercial - 2) % gridStyles.length];
    }

    portfolioItems.push({
      id: idCounter++,
      category,
      title,
      location,
      src,
      style: itemStyle,
      type: 'image'
    });
  });

  fs.writeFileSync(outputJsonPath, JSON.stringify(portfolioItems, null, 2), 'utf-8');
  console.log(`Successfully generated metadata for ${portfolioItems.length} verified photo items at ${outputJsonPath}`);
}

main();
