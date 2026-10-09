-- Prisma uses the database role for trusted server-side access. RLS remains
-- enabled for API-facing roles, while the database role retains its normal
-- owner bypass so existing server actions are not interrupted.

DO $$
DECLARE
  table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY[
    'AdminUser', 'Event', 'EventRegistration', 'Course', 'BoardMember',
    'GalleryImage', 'ContactMessage', 'SurveyResponse', 'SurveyField',
    'RecycleBinItem', 'News', 'VolunteerRole', 'Mentor',
    'SpeakerOpportunity', 'SponsorshipPackage', 'MentorshipApplication',
    'CourseEnrollment', 'PaymentSettings', 'HeroSettings'
  ]
  LOOP
    IF to_regclass(format('public.%I', table_name)) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I NO FORCE ROW LEVEL SECURITY', table_name);
    END IF;
  END LOOP;
END $$;
