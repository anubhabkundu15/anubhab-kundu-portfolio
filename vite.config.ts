// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readFileSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GITHUB_PAGES=true builds a static copy for GitHub Pages; every other build is the normal
// Lovable site and stays exactly as before.
const githubPages = process.env["GITHUB_PAGES"] === "true";

// The live Lovable site keeps serving images, the CV and the contact form for the GitHub copy.
const lovableOrigin = "https://anubhab-kundu-portfolio.lovable.app";

// A project site lives at https://<owner>.github.io/<repo>/, a user site at the domain root.
// A relative base ('./') cannot work here: nested pages such as /projects/<slug> would look for
// their files in the wrong folder, so the base is the repository path.
function githubPagesBase() {
  const repo = (process.env["GITHUB_REPOSITORY"] ?? "").split("/")[1] ?? "";
  if (!repo || repo.endsWith(".github.io")) return "/";
  return `/${repo}/`;
}

function projectPages() {
  const source = readFileSync("src/lib/portfolio.ts", "utf8");
  return [...source.matchAll(/slug: "([^"]+)"/g)].map((m) => ({ path: `/projects/${m[1]}` }));
}

export default defineConfig(
  githubPages
    ? {
        tanstackStart: {
          server: { entry: "server" },
          pages: [{ path: "/" }, { path: "/contact" }, ...projectPages()],
          prerender: { enabled: true, autoStaticPathsDiscovery: false },
          // Shell used as 404.html so old links like /about still reach the right section.
          spa: { enabled: true },
        },
        vite: {
          base: githubPagesBase(),
          define: {
            "import.meta.env.VITE_CONTACT_ORIGIN": JSON.stringify(lovableOrigin),
          },
          plugins: [
            {
              name: "github-pages-asset-origin",
              enforce: "pre",
              transform(code: string, id: string) {
                if (!id.endsWith(".asset.json")) return null;
                return code.replaceAll('"/__l5e/', `"${lovableOrigin}/__l5e/`);
              },
            },
          ],
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
