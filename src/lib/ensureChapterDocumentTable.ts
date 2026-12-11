import { prisma } from "@/lib/prisma";

// Creates the ChapterDocument table on first use if the migration
// (prisma/migrations/20261211120000_add_chapter_documents) has not been run
// on this database yet. Same SQL as the migration, so running
// `prisma migrate deploy` later is still safe.
let ready: Promise<void> | null = null;

export function ensureChapterDocumentTable() {
  if (!ready) {
    ready = (async () => {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "ChapterDocument" (
          "id" TEXT NOT NULL,
          "title" TEXT NOT NULL,
          "url" TEXT NOT NULL,
          "fileName" TEXT NOT NULL,
          "fileType" TEXT NOT NULL,
          "fileSize" INTEGER NOT NULL DEFAULT 0,
          "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          CONSTRAINT "ChapterDocument_pkey" PRIMARY KEY ("id")
        )`);
      await prisma.$executeRawUnsafe(`ALTER TABLE "ChapterDocument" ENABLE ROW LEVEL SECURITY`);
    })().catch((error) => {
      ready = null; // retry on the next request
      throw error;
    });
  }
  return ready;
}
