// generate-inventory.js
// Reads sample-app/package-lock.json and writes reports/dependency-inventory.csv

const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '..', 'sample-app');
const lock = JSON.parse(fs.readFileSync(path.join(appDir, 'package-lock.json'), 'utf8'));
const packages = lock.packages;

// The root entry ("") describes our own app
const root = packages[''];
const directProd = Object.keys(root.dependencies || {});
const directDev = Object.keys(root.devDependencies || {});

// Helper: get the package name from a lock-file path
// e.g. "node_modules/express/node_modules/debug" -> "debug"
function nameFromKey(key) {
  const marker = 'node_modules/';
  return key.substring(key.lastIndexOf(marker) + marker.length);
}

// Step 1: build a map  child name -> set of parent names
const parentsOf = {};
for (const [key, info] of Object.entries(packages)) {
  const parentName = key === '' ? 'sample-app (root)' : nameFromKey(key);
  const children = Object.keys({
    ...(info.dependencies || {}),
    ...(info.optionalDependencies || {}),
    ...(info.peerDependencies || {})
  });
  for (const child of children) {
    if (!parentsOf[child]) parentsOf[child] = new Set();
    parentsOf[child].add(parentName);
  }
}

// Helper: wrap a value so commas/quotes do not break the CSV
function csv(value) {
  const text = String(value === undefined ? '' : value);
  return '"' + text.replace(/"/g, '""') + '"';
}

// Step 2: build one row per installed package
const header = ['Package Name', 'Installed Version', 'Dependency Type', 'Environment', 'Purpose', 'Parent Dependencies'];
const rows = [header.map(csv).join(',')];
let count = 0;

for (const [key, info] of Object.entries(packages)) {
  if (key === '') continue; // skip our own app

  const name = nameFromKey(key);

  let type = 'Transitive';
  if (directProd.includes(name) && key === 'node_modules/' + name) type = 'Direct';
  if (directDev.includes(name) && key === 'node_modules/' + name) type = 'Direct (dev)';

  const environment = info.dev ? 'Development' : 'Production';

  // Purpose: read the real "description" from the package's own package.json
  let purpose = '';
  try {
    const pkgJson = JSON.parse(fs.readFileSync(path.join(appDir, key, 'package.json'), 'utf8'));
    purpose = pkgJson.description || '';
  } catch (e) {
    purpose = '(description not available)';
  }

  const parents = parentsOf[name] ? Array.from(parentsOf[name]).sort().join('; ') : '';

  rows.push([name, info.version, type, environment, purpose, parents].map(csv).join(','));
  count++;
}

const outFile = path.join(__dirname, '..', 'reports', 'dependency-inventory.csv');
fs.writeFileSync(outFile, rows.join('\n'), 'utf8');
console.log('Inventory written to ' + outFile);
console.log('Total packages listed: ' + count);