-- Reconcile the historical casing mismatch without dropping existing data.
-- Existing deployments may have "hasPmiId" while the Prisma schema expects "hasPMIId".
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'MentorshipApplication'
      AND column_name = 'hasPmiId'
  ) AND NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'MentorshipApplication'
      AND column_name = 'hasPMIId'
  ) THEN
    ALTER TABLE "MentorshipApplication" RENAME COLUMN "hasPmiId" TO "hasPMIId";
  END IF;
END $$;
