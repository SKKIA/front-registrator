import {config} from "dotenv";
import {configDefaults, defineConfig} from 'vitest/config';

export default defineConfig({
  test: {
    env: {
      ...config({path: ".env"}).parsed,
    },
    exclude: [
      ...configDefaults.exclude,
      "e2e/*"
    ]
  },
  resolve: {
    alias: {
      '@': __dirname,
    },
  },
});
