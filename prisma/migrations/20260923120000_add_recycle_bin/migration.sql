CREATE TABLE "RecycleBinItem" (
    "id" TEXT NOT NULL,
    "entity" TEXT NOT NULL,
    "recordId" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "deletedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RecycleBinItem_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "RecycleBinItem_deletedAt_idx" ON "RecycleBinItem"("deletedAt");
