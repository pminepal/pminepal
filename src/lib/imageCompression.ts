import imageCompression from 'browser-image-compression';

export async function compressImage(file: File): Promise<File> {
  // Compression disabled to maintain 100% quality for admin uploads 
  // (hero sections, board members, gallery, etc.)
  return file;
}
