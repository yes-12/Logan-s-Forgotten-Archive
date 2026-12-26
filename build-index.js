const fs = require('fs');
const path = require('path');

const DEMOS_DIR = path.join(__dirname, 'demos');
const OUTPUT_FILE = path.join(__dirname, 'demos.json');
const STOCKS = ['manila', 'kraft', 'sage'];

const folders = fs.readdirSync(DEMOS_DIR, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map((dir, i) => {
    const folderPath = path.join(DEMOS_DIR, dir.name);
    const metaPath = path.join(folderPath, 'meta.json');
    
    // Read meta.json if it exists, otherwise use defaults
    let meta = {};
    if (fs.existsSync(metaPath)) {
      meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    }

    const num = String(i + 1).padStart(3, '0');
    const cleanTitle = meta.title || dir.name.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

    return {
      id: `FILE_${num}`,
      tab: `${num} // ${meta.stamp || 'DEMO'}`,
      title: cleanTitle,
      stock: meta.stock || STOCKS[i % STOCKS.length], // Auto-alternates folder colors
      stamp: meta.stamp || '',
      date: meta.date || '2026',
      desc: meta.desc || 'An interactive web experiment.',
      note: meta.note || '',
      demoUrl: `demos/${dir.name}/`
    };
  });

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(folders, null, 2));
console.log(`Indexed ${folders.length} demos into demos.json`);
