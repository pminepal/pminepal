"use server";

import path from "path";
import crypto from "crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { prisma } from "@/lib/prisma";
import { archiveBeforeDelete } from "@/lib/recycleBin";
import { ensureChapterDocumentTable } from "@/lib/ensureChapterDocumentTable";

// Chapter By Laws documents: PDF and Word files uploaded from the admin panel
// and listed publicly on /chapter-bylaws.

const BUCKET = "images";
const FOLDER = "documents";
const MAX_SIZE = 20 * 1024 * 1024; // 20MB

const ALLOWED_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

async function requireAdmin() {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_session")?.value !== "authenticated") {
    throw new Error("Unauthorized");
  }
}

function getSupabase() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_KEY;
  return supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
}

function checkFile(fileName: string, fileSize: number) {
  const ext = path.extname(fileName || "").toLowerCase();
  if (!ALLOWED_TYPES[ext]) {
    throw new Error("Only PDF and Word (.doc, .docx) files are allowed");
  }
  if (!fileSize || fileSize <= 0) throw new Error("The file is empty");
  if (fileSize > MAX_SIZE) throw new Error("File size exceeds 20MB limit");
  return { ext, contentType: ALLOWED_TYPES[ext] };
}

function storageName(fileName: string, ext: string) {
  const clean = path
    .basename(fileName, path.extname(fileName))
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 40);
  return `${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${clean}${ext}`;
}

function revalidateDocumentPages() {
  revalidatePath("/admin/dashboard/bylaws");
  revalidatePath("/chapter-bylaws");
}

export async function getChapterDocuments() {
  try {
    await ensureChapterDocumentTable();
    const documents = await prisma.chapterDocument.findMany({ orderBy: { createdAt: "desc" } });
    return { documents };
  } catch (error) {
    console.error("Failed to fetch chapter documents:", error);
    return { documents: [], error: "Failed to fetch documents" };
  }
}

/**
 * Step 1 of an upload. When Supabase Storage is configured the browser uploads
 * the file straight to a signed URL, so large PDFs never pass through the
 * server action body (which hosting platforms cap at a few MB). Without
 * Supabase (local development) the caller falls back to uploadChapterDocumentLocally.
 */
export async function createChapterDocumentUploadUrl(fileName: string, fileSize: number) {
  try {
    await requireAdmin();
    const { ext, contentType } = checkFile(fileName, fileSize);
    const supabase = getSupabase();
    if (!supabase) return { success: true as const, mode: "local" as const };

    const objectPath = `${FOLDER}/${storageName(fileName, ext)}`;
    const { data, error } = await supabase.storage.from(BUCKET).createSignedUploadUrl(objectPath);
    if (error || !data) throw new Error(error?.message || "Could not prepare upload");

    return {
      success: true as const,
      mode: "signed" as const,
      signedUrl: data.signedUrl,
      path: objectPath,
      contentType,
    };
  } catch (error) {
    return { success: false as const, error: (error as Error).message || "Upload failed" };
  }
}

/** Step 2 of a signed upload: record the uploaded file in the database. */
export async function saveChapterDocument(data: {
  title: string;
  path: string;
  fileName: string;
  fileSize: number;
}) {
  try {
    await requireAdmin();
    const { contentType } = checkFile(data.fileName, data.fileSize);
    if (!data.path.startsWith(`${FOLDER}/`) || data.path.includes("..")) {
      throw new Error("Invalid file path");
    }
    const supabase = getSupabase();
    if (!supabase) throw new Error("File storage is not configured");

    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET).getPublicUrl(data.path);

    await ensureChapterDocumentTable();
    await prisma.chapterDocument.create({
      data: {
        title: data.title.trim() || path.basename(data.fileName, path.extname(data.fileName)),
        url: publicUrl,
        fileName: data.fileName.slice(0, 200),
        fileType: contentType,
        fileSize: data.fileSize,
      },
    });
    revalidateDocumentPages();
    return { success: true, message: "Document uploaded successfully" };
  } catch (error) {
    console.error("Failed to save chapter document:", error);
    return { success: false, error: (error as Error).message || "Failed to save document" };
  }
}

/** Fallback when Supabase is not configured: save under public/uploads/documents. */
export async function uploadChapterDocumentLocally(formData: FormData) {
  try {
    await requireAdmin();
    const file = formData.get("file") as File | null;
    const title = ((formData.get("title") as string) || "").trim();
    if (!file || !file.name) throw new Error("Please choose a file");
    const { ext, contentType } = checkFile(file.name, file.size);

    const fs = await import("fs/promises");
    const filename = storageName(file.name, ext);
    const dir = path.join(process.cwd(), "public", "uploads", FOLDER);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, filename), Buffer.from(await file.arrayBuffer()));

    await ensureChapterDocumentTable();
    await prisma.chapterDocument.create({
      data: {
        title: title || path.basename(file.name, path.extname(file.name)),
        url: `/uploads/${FOLDER}/${filename}`,
        fileName: file.name.slice(0, 200),
        fileType: contentType,
        fileSize: file.size,
      },
    });
    revalidateDocumentPages();
    return { success: true, message: "Document uploaded successfully" };
  } catch (error) {
    console.error("Failed to upload chapter document:", error);
    return { success: false, error: (error as Error).message || "Failed to upload document" };
  }
}

export async function deleteChapterDocument(id: string) {
  try {
    await requireAdmin();
    // Moves the record to the Recycle Bin; the stored file is kept so the
    // document can be restored from there.
    await archiveBeforeDelete("ChapterDocument", prisma.chapterDocument, id);
    revalidateDocumentPages();
    return { success: true, message: "Document moved to Recycle Bin" };
  } catch (error) {
    console.error("Failed to delete chapter document:", error);
    return { success: false, error: "Failed to delete document" };
  }
}
