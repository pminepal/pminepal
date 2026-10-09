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

  let modified = false;

  // Add import if it has textareas
  if (content.includes('<textarea') && !content.includes('RichTextEditor')) {
    const importStatement = `import { RichTextEditor } from "@/components/admin/RichTextEditor";\n`;
    const lastImportIndex = content.lastIndexOf('import ');
    const endOfLastImport = content.indexOf('\n', lastImportIndex);
    content = content.slice(0, endOfLastImport + 1) + importStatement + content.slice(endOfLastImport + 1);
    modified = true;
  }

  // Replace textareas with RichTextEditor
  // Regex to match <textarea name="xyz" ... /> or <textarea name="xyz" defaultValue={...} ... />
  // We want to capture the name and defaultValue
  const textareaRegex = /<textarea\s+name="([^"]+)"(?:[^>]*defaultValue={([^}]+)})?[^>]*\/>/g;
  
  content = content.replace(textareaRegex, (match, name, defaultValue) => {
    modified = true;
    if (defaultValue) {
      return `<RichTextEditor name="${name}" value={${defaultValue} || ""} />`;
    } else {
      return `<RichTextEditor name="${name}" value="" />`;
    }
  });

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
  }
}

walkDir(searchDir, processFile);
console.log("Done");
