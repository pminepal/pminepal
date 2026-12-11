-- Chapter By Laws documents (PDF / Word) uploaded from the admin panel.
CREATE TABLE IF NOT EXISTS "ChapterDocument" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ChapterDocument_pkey" PRIMARY KEY ("id")
);

-- Keep the table private to Supabase's REST API, matching the other tables.
-- Prisma's database role keeps its owner bypass (no FORCE), as in
-- 20261009100500_allow_database_role_to_bypass_rls.
ALTER TABLE "ChapterDocument" ENABLE ROW LEVEL SECURITY;
