import fs from 'fs';
import path from 'path';

const searchDir = './src/app/admin/dashboard';

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(path.join(dir, f));
    }
  });
}

function processFile(filePath) {
  if (!filePath.endsWith('page.tsx')) return;
  if (!filePath.includes('/new/') && !filePath.includes('/edit/')) return;

  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // 1. Wrapper boxes
  content = content.replace(/className="bg-white border border-\[#c3c4c7\] shadow-\[0_1px_1px_rgba\(0,0,0,0\.04\)\]"/g, 'className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4"');
  
  // 2. Headings in boxes
  content = content.replace(/className="px-3 py-2 border-b border-\[#c3c4c7\] font-semibold text-\[14px\]"/g, 'className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3"');
  
  // 3. Inner box containers
  content = content.replace(/className="p-3 text-\[13px\] space-y-3"/g, 'className="space-y-4"');
  content = content.replace(/className="p-3 space-y-3 text-\[13px\]"/g, 'className="space-y-4"');
  content = content.replace(/className="pt-3 border-t border-gray-100 text-right"/g, 'className="pt-4 border-t border-gray-100"');
  
  // 4. Inputs
  content = content.replace(/className="w-full border border-\[#8c8f94\] p-1 text-sm focus:border-\[#2271b1\] focus:ring-1 focus:ring-\[#2271b1\] outline-none"/g, 'className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none"');
  
  // 5. Title Inputs
  content = content.replace(/className="w-full text-2xl p-2 border border-\[#8c8f94\] bg-white focus:border-\[#2271b1\] focus:ring-1 focus:ring-\[#2271b1\] outline-none shadow-sm"/g, 'className="w-full text-2xl font-bold border border-gray-300 p-4 rounded-xl focus:ring-2 focus:ring-[#005E9E]/20 focus:border-[#005E9E] outline-none transition-all placeholder:text-gray-400 placeholder:font-normal"');
  
  // 6. Buttons
  content = content.replace(/className="bg-\[#2271b1\] hover:bg-\[#135e96\] text-white px-4 py-1\.5 rounded border border-\[#2271b1\] text-\[13px\] font-semibold transition-colors"/g, 'className="w-full bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors"');

  // 7. Checkboxes
  content = content.replace(/className="rounded border-gray-400 text-\[#2271b1\]"/g, 'className="w-4 h-4 rounded border-gray-300 text-[#005E9E] mr-2"');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Redesigned ${filePath}`);
  }
}

walkDir(searchDir, processFile);
console.log("Done");
