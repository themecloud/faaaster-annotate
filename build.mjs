import { readFile } from "node:fs/promises";
import * as esbuild from "esbuild";

const watch = process.argv.includes("--watch");

// html-to-image 1.11 shrinks every px font-size (floor − 0.1px) when it clones
// the page: in the captures, text comes out smaller than on the page and
// wraps differently. Same fix as WordPress Studio's patch
// (html-to-image+1.11.13.patch), applied here at bundle time. The build fails
// if the code moved, so a version bump of html-to-image is checked by hand.
const FONT_SIZE_REDUCTION =
  /\n[ \t]*if \(name === 'font-size' && value\.endsWith\('px'\)\) \{\n[\s\S]*?reducedFont[\s\S]*?\n[ \t]*\}\n/;

const keepFontSize = {
  name: "html-to-image-keep-font-size",
  setup(build) {
    build.onLoad({ filter: /html-to-image[\\/](es|lib)[\\/]clone-node\.js$/ }, async (args) => {
      const source = await readFile(args.path, "utf8");
      if (!FONT_SIZE_REDUCTION.test(source)) {
        throw new Error(
          "html-to-image: font-size reduction not found in " +
            args.path +
            " — check the fix against the installed version"
        );
      }
      return { contents: source.replace(FONT_SIZE_REDUCTION, "\n"), loader: "js" };
    });
  },
};

/** @type {import('esbuild').BuildOptions} */
const options = {
  entryPoints: ["src/index.jsx"],
  bundle: true,
  minify: !watch,
  format: "iife",
  target: ["es2019"],
  outfile: "dist/faaaster-annotate.js",
  jsx: "automatic",
  jsxImportSource: "preact",
  loader: {
    ".css": "text",
    ".svg": "text",
  },
  define: {
    "process.env.NODE_ENV": watch ? '"development"' : '"production"',
  },
  plugins: [keepFontSize],
  logLevel: "info",
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
