const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (fullPath.includes('admin')) continue;
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // replacements
      content = content.replace(/blue-50\b/g, 'PMIbd-light/20');
      content = content.replace(/blue-100\b/g, 'PMIbd-light/40');
      content = content.replace(/blue-200\b/g, 'PMIbd-light');
      content = content.replace(/blue-300\b/g, 'PMIbd-mid');
      content = content.replace(/blue-400\b/g, 'PMIbd-purple');
      content = content.replace(/blue-500\b/g, 'PMIbd-purple');
      content = content.replace(/blue-600\b/g, 'PMIbd-purple');
      content = content.replace(/blue-700\b/g, 'PMIbd-violet');
      content = content.replace(/blue-800\b/g, 'PMIbd-violet');
      content = content.replace(/blue-900\b/g, 'PMIbd-navy');
      content = content.replace(/blue-950\b/g, 'PMIbd-deep');
      
      // replace hardcoded PMI blue
      content = content.replace(/#005E9E/g, '#4f17a8');
      
      // replace layout.tsx text and bg
      if (fullPath.endsWith('layout.tsx')) {
        content = content.replace(/bg-white text-\[#333\]/, 'bg-PMIbd-page-bg text-PMIbd-dark');
      }

      fs.writeFileSync(fullPath, content);
    }
  }
}

processDir(path.join(__dirname, 'src/app'));
processDir(path.join(__dirname, 'src/components'));
