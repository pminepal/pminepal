-- Supabase exposes the public schema through its REST API.  Keep every
-- application table private unless an explicit, reviewed policy is added.
-- The application uses Prisma with the database role, which is not subject
-- to RLS, so this does not change server-side application access.

DO $$
DECLARE
  table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY[
    'AdminUser',
    'Event',
    'EventRegistration',
    'Course',
    'BoardMember',
    'GalleryImage',
    'ContactMessage',
    'SurveyResponse',
    'SurveyField',
    'RecycleBinItem',
    'News',
    'VolunteerRole',
    'Mentor',
    'SpeakerOpportunity',
    'SponsorshipPackage',
    'MentorshipApplication',
    'CourseEnrollment',
    'PaymentSettings',
    'HeroSettings'
  ]
  LOOP
    IF to_regclass(format('public.%I', table_name)) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', table_name);
      EXECUTE format('ALTER TABLE public.%I FORCE ROW LEVEL SECURITY', table_name);
    END IF;
  END LOOP;
END $$;
