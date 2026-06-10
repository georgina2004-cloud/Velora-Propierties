const fs = require('fs');
const path = require('path');

const PROPERTIES_DIR = path.join(__dirname, '..', 'public', 'properties');
const OUTPUT_FILE = path.join(__dirname, '..', 'data', 'propertyImages.json');

const FOLDER_TO_ID = {
  'acropolis': 'prop-acropolis',
  'plaza-las-praderas': 'prop-praderas',
  'masachapa': 'prop-masachapa',
  'reparto-san-juan': 'prop-san-juan',
  'carretera-sur': 'prop-carretera-sur',
  'colegio-americano': 'prop-colegio-americano',
  'arquitectonica-familiar': 'prop-familiar',
  'santo-domingo': 'prop-santo-domingo'
};

// Supported image extensions
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg']);

function getFileRank(filename) {
  const name = path.parse(filename).name.toLowerCase().trim();
  if (name === 'hero') return 0;
  if (/^\d+$/.test(name)) return parseInt(name, 10);
  if (name === 'image') return 0;
  if (name === 'image copy') return 1;
  const copyMatch = name.match(/^image copy\s+(\d+)$/);
  if (copyMatch) {
    return parseInt(copyMatch[1], 10);
  }
  const numberMatch = name.match(/\d+/);
  if (numberMatch) {
    return parseInt(numberMatch[0], 10) + 100;
  }
  return 999;
}

function normalizeFolder(folderName) {
  const folderPath = path.join(PROPERTIES_DIR, folderName);
  if (!fs.statSync(folderPath).isDirectory()) return [];

  // Read files and filter images
  const files = fs.readdirSync(folderPath).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return IMAGE_EXTENSIONS.has(ext);
  });

  if (files.length === 0) return [];

  // Map to objects with original name and rank, then sort by rank
  const sortedFiles = files.map(file => ({
    original: file,
    rank: getFileRank(file)
  })).sort((a, b) => {
    if (a.rank !== b.rank) {
      return a.rank - b.rank;
    }
    return a.original.localeCompare(b.original);
  });

  console.log(`Processing folder "${folderName}" (${sortedFiles.length} images)...`);

  // Step 1: Rename to temporary names to avoid conflicts (e.g. if target name already exists)
  const tempFiles = [];
  for (let i = 0; i < sortedFiles.length; i++) {
    const oldPath = path.join(folderPath, sortedFiles[i].original);
    const tempName = `_temp_renaming_${i}.png`;
    const tempPath = path.join(folderPath, tempName);
    fs.renameSync(oldPath, tempPath);
    tempFiles.push(tempPath);
  }

  // Step 2: Rename from temp names to final normalized names
  const resultPaths = [];
  for (let i = 0; i < tempFiles.length; i++) {
    const finalName = i === 0 ? 'hero.png' : `${i}.png`;
    const finalPath = path.join(folderPath, finalName);
    fs.renameSync(tempFiles[i], finalPath);
    resultPaths.push(`/properties/${folderName}/${finalName}`);
  }

  return resultPaths;
}

function main() {
  if (!fs.existsSync(PROPERTIES_DIR)) {
    console.error(`Properties directory not found at: ${PROPERTIES_DIR}`);
    process.exit(1);
  }

  const folders = fs.readdirSync(PROPERTIES_DIR);
  const propertyImagesMap = {};

  for (const folder of folders) {
    const folderPath = path.join(PROPERTIES_DIR, folder);
    if (fs.statSync(folderPath).isDirectory()) {
      const id = FOLDER_TO_ID[folder] || `prop-${folder}`;
      const relativePaths = normalizeFolder(folder);
      propertyImagesMap[id] = relativePaths;
    }
  }

  // Write the mapping to data/propertyImages.json
  const dataDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(propertyImagesMap, null, 2), 'utf8');
  console.log(`Successfully generated image mapping file at: ${OUTPUT_FILE}`);
}

main();
