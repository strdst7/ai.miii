import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  // Keep the starter on the flat config export that actually runs under the pinned ESLint/Next toolchain.
  ...nextCoreWebVitals,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Archived copies of earlier versions of the site; not part of the app.
    "miii.ai  rna/**",
    // Standalone Vite prototype with its own dependencies and tsconfig.
    "agon-agent_1-2803e1be/**",
  ]),
]);
