import next from "@next/eslint-plugin-next";
import { globalIgnores } from "eslint/config";
import { config as reactConfig } from "./react-internal.js";

export const nextJsConfig = [
  ...reactConfig,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    plugins: { "@next/next": next },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs["core-web-vitals"].rules,
    },
  },
];
