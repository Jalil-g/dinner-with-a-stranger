-- Which version of the privacy note each signup agreed to.
-- Existing rows stay NULL: they were made before the note was versioned.
ALTER TABLE "Submission" ADD COLUMN "privacyVersion" INTEGER;
