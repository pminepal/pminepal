const fs = require('fs');
const path = require('path');

const dirs = [
  'src/app',
  'src/components',
  'src/lib'
];

const excludeDirs = [
  'src/app/admin',
  'src/app/api',
  'src/app/actions',
  'src/components/admin'
];

function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    if (excludeDirs.some(ex => fullPath.startsWith(ex))) {
      return;
    }
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(fullPath));
    } else {
      if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
        results.push(fullPath);
      }
    }
  });
  return results;
}

let files = [];
dirs.forEach(dir => {
  files = files.concat(walkDir(dir));
});

let modifiedCount = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  
  // Replace PMI with PMI® 
  // - Must be a standalone word (boundary on both sides or special cases)
  // - Not preceded by 'www.' or 'pmjobs.'
  // - Not followed by '®' or 'Id'
  // - Also need to handle 'PMI-check' if needed, it will become 'PMI®-check' which is probably fine.
  
  const regex = /(?<!www\.|pmjobs\.)\bPMI\b(?!®|Id)/g;
  
  if (regex.test(content)) {
    const newContent = content.replace(regex, 'PMI®');
    if (newContent !== content) {
      fs.writeFileSync(file, newContent, 'utf-8');
      modifiedCount++;
      console.log(`Updated ${file}`);
    }
  }
});

console.log(`Updated ${modifiedCount} files.`);
