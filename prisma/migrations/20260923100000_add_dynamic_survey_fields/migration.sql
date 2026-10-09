CREATE TABLE "SurveyField" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "fieldKey" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'text',
    "options" JSONB,
    "required" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "SurveyField_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SurveyField_fieldKey_key" ON "SurveyField"("fieldKey");

INSERT INTO "SurveyField" ("id", "label", "fieldKey", "type", "options", "required", "sortOrder", "updatedAt") VALUES
('survey_name', 'Name', 'name', 'text', NULL, true, 0, CURRENT_TIMESTAMP),
('survey_email', 'Email address', 'email', 'email', NULL, true, 1, CURRENT_TIMESTAMP),
('survey_role', 'I am a', 'role', 'select', '["PMI member","Project professional","Student","Community partner","Other"]', true, 2, CURRENT_TIMESTAMP),
('survey_rating', 'How would you rate your experience?', 'rating', 'select', '["Excellent","Good","Fair","Needs improvement"]', true, 3, CURRENT_TIMESTAMP),
('survey_interests', 'What would you like to see more of?', 'interests', 'select', '["Professional development and training","Networking and community events","Mentorship","Volunteering opportunities","Resources for students and early-career professionals"]', true, 4, CURRENT_TIMESTAMP),
('survey_feedback', 'Your feedback', 'feedback', 'textarea', NULL, true, 5, CURRENT_TIMESTAMP)
ON CONFLICT ("fieldKey") DO NOTHING;
