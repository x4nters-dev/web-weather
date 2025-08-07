import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import tanstackQuery from '@tanstack/eslint-plugin-query';
import json from "@eslint/json";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  // @ts-expect-error type in configuration
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  tanstackQuery.configs["flat/recommended"],
  {
    extends: ['next'],
    rules: {
      'react/react-in-jsx-scope': "off",
    },
    settings: {
      react: {
        "version": "detect"
      }
    }
  },
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"],
  },
]);
