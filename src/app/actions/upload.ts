"use server";

import path from "path";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

export async function saveFileLocally(file: File | null, compress: boolean = false): Promise<string | null> {
  if (!file || file.size === 0 || !file.name) return null;

  const MAX_SIZE = 5 * 1024 * 1024; // 5MB limit
  if (file.size > MAX_SIZE) {
    throw new Error("File size exceeds 5MB limit");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  
  let finalBuffer = buffer;
  let filename = "";
  let contentType = file.type || "application/octet-stream";

  if (compress) {
    // Compress using sharp to WebP format to maintain quality while reducing size
    finalBuffer = await sharp(buffer)
      .webp({ quality: 85 })
      .toBuffer();
    filename = `${crypto.randomUUID()}.webp`;
    contentType = "image/webp";
  } else {
    // Keep original format and 100% quality
    const ext = path.extname(file.name) || ".jpg";
    filename = `${crypto.randomUUID()}${ext}`;
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_KEY;

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { error } = await supabase
      .storage
      .from("images")
      .upload(filename, finalBuffer, {
        contentType,
      });

    if (error) {
      console.error("Supabase upload error:", error);
      throw new Error(`Upload failed: ${error.message}`);
    }

    const { data: { publicUrl } } = supabase.storage.from("images").getPublicUrl(filename);
    return publicUrl;
  }

  // Fallback to local upload if Supabase is not configured yet
  const fs = await import("fs/promises");
  const filepath = path.join(process.cwd(), "public", "uploads", filename);
  await fs.mkdir(path.dirname(filepath), { recursive: true });
  await fs.writeFile(filepath, finalBuffer);
  return `/uploads/${filename}`;
}

export async function saveCvFile(file: File | null): Promise<string | null> {
  if (!file || file.size === 0 || !file.name) return null;

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = path.extname(file.name).toLowerCase() || ".pdf";
  const cleanName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 30);
  const filename = `cv_${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${cleanName}${ext}`;

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { error } = await supabase.storage
        .from("images")
        .upload(`cvs/${filename}`, buffer, {
          contentType: file.type || "application/octet-stream",
          upsert: true,
        });

      if (!error) {
        const {
          data: { publicUrl },
        } = supabase.storage.from("images").getPublicUrl(`cvs/${filename}`);
        return publicUrl;
      }
    } catch (e) {
      console.warn("Supabase upload error, using local storage:", e);
    }
  }

  // Fallback to local upload
  const fs = await import("fs/promises");
  const uploadDir = path.join(process.cwd(), "public", "uploads", "cv");
  await fs.mkdir(uploadDir, { recursive: true });
  const filepath = path.join(uploadDir, filename);
  await fs.writeFile(filepath, buffer);
  return `/uploads/cv/${filename}`;
}

