import { readFileSync } from "node:fs";
import { cwd } from "node:process";
import typescript from "@rollup/plugin-typescript";

const pkg = JSON.parse(readFileSync(`${cwd()}/package.json`, "utf8"));

export default {
  input: {
    index: "src/index.ts",
    "react/index": "src/react/index.ts",
  },
  output: [
    {
      dir: "dist",
      format: "esm",
      entryFileNames: "[name].js",
    },
    {
      dir: "dist",
      format: "cjs",
      entryFileNames: "[name].cjs",
    },
  ],
  plugins: [
    typescript({
      declaration: true,
      declarationDir: "dist",
    }),
  ],
  external: [
    "react",
    "react/jsx-runtime",
    ...Object.keys(pkg.peerDependencies ?? {}),
  ],
};
