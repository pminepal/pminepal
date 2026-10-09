const fs = require('fs');
const file = 'src/app/admin/dashboard/gallery/page.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  'import { getGalleryImages, createGalleryImage, deleteGalleryImage } from "@/app/actions/dynamic";',
  'import { getGalleryImages, createGalleryImage, deleteGalleryImage } from "@/app/actions/dynamic";\nimport { GalleryUploadForm } from "@/components/admin/GalleryUploadForm";'
);

const oldForm = `<form action={handleUpload} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Image Upload</label>
            <input type="file" name="file" accept="image/*" className="w-full border border-gray-300 p-2 rounded-lg bg-gray-50 focus:border-[#005E9E] outline-none" />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Or Media URL (YouTube/Image)</label>
            <input type="url" name="url" placeholder="https://example.com/video" className="w-full border border-gray-300 p-2.5 rounded-lg focus:border-[#005E9E] focus:ring-1 focus:ring-[#005E9E] outline-none" />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Caption (Optional)</label>
            <input type="text" name="caption" placeholder="Image description" className="w-full border border-gray-300 p-2.5 rounded-lg focus:border-[#005E9E] focus:ring-1 focus:ring-[#005E9E] outline-none" />
          </div>
          <button type="submit" className="bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors whitespace-nowrap h-[46px]">
            Upload
          </button>
        </form>`;

code = code.replace(oldForm, '<GalleryUploadForm uploadAction={handleUpload} />');

fs.writeFileSync(file, code);
