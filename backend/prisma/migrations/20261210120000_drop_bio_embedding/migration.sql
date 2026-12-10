-- bioEmbedding was never written to. Generating embeddings would mean sending
-- bios to a third-party model API, which the privacy note rules out, so drop it.
ALTER TABLE "Submission" DROP COLUMN "bioEmbedding";
