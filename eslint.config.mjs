import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const reactHooks = nextVitals.find((config) => config.plugins?.["react-hooks"]).plugins["react-hooks"];

export default defineConfig([
  ...nextVitals,
  {
    // Nové pravidlo React Compileru z eslint-config-next 16; existující efekty
    // fungují, přepis je samostatný úkol. Zatím jen varování.
    plugins: { "react-hooks": reactHooks },
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "convex/_generated/**"]),
]);
