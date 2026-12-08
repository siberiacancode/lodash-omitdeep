import { oxfmt } from "@siberiacancode/oxfmt";
import { vitest } from "@siberiacancode/vitest";
import { defineConfig } from "vite-plus";

export default defineConfig({
  check: {
    fmt: false,
  },
  fmt: {
    ...oxfmt,
    ignorePatterns: ["**/dist", "**/node_modules", "pnpm-lock.yaml"],
  },
  pack: [
    {
      clean: true,
      dts: { generator: "tsrs" },
      entry: ["src/index.ts"],
      fixedExtension: true,
      format: "es",
      outDir: "dist/esm",
      platform: "neutral",
      sourcemap: true,
      target: "esnext",
    },
    {
      clean: true,
      dts: { generator: "tsrs" },
      entry: ["src/index.ts"],
      fixedExtension: true,
      format: "cjs",
      outDir: "dist/cjs",
      outputOptions: {
        exports: "named",
      },
      platform: "neutral",
      sourcemap: true,
      target: "esnext",
    },
  ],
  test: {
    ...vitest,
    typecheck: {
      checker: "tsrs",
      ignoreSourceErrors: true,
    },
  },
});
