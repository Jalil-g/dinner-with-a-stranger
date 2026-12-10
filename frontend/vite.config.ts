import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command, mode }) => {
  // A production build without an API URL would quietly call localhost.
  // Stop the build instead (set VITE_API_BASE_URL in the environment or .env).
  if (command === "build" && mode === "production") {
    const env = loadEnv(mode, process.cwd(), "VITE_");
    if (!env.VITE_API_BASE_URL) {
      throw new Error(
        "VITE_API_BASE_URL is not set. Set it to the backend URL, e.g. VITE_API_BASE_URL=https://api.example.org npm run build -w frontend",
      );
    }
  }

  return {
    plugins: [react(), tailwindcss()],
  };
});
