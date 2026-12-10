import { defineConfig } from "vitest/config";

// Unit tests for shared/ (the validation schema) and backend/ (the API, with
// the database mocked). No Postgres needed. Run `npm test` from the root.
export default defineConfig({
  test: {
    include: ["shared/**/*.test.ts", "backend/src/**/*.test.ts"],
    exclude: ["**/node_modules/**", "**/dist/**"],
    environment: "node",
  },
});
