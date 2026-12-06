import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { THEME_STORAGE_KEY, themeInitScript } from "@/lib/theme";

const css = readFileSync("src/styles.css", "utf8");

const lightTokens = [...(css.match(/:root\s*\{[^}]*\}/g) ?? []).join("\n").matchAll(/--([a-z0-9-]+)\s*:/g)]
  .map((m) => m[1])
  .filter((name) => name !== "radius");
const darkTokens = new Set(
  [...(css.match(/\.dark\s*\{[^}]*\}/g) ?? []).join("\n").matchAll(/--([a-z0-9-]+)\s*:/g)].map(
    (m) => m[1],
  ),
);

describe("Light and dark themes", () => {
  it("applies the stored theme before the page paints", () => {
    expect(themeInitScript).toContain(`var k="${THEME_STORAGE_KEY}"`);
    expect(themeInitScript).toContain("localStorage.getItem(k)");
    expect(themeInitScript).toContain('classList.toggle("dark"');
    expect(themeInitScript).toContain("prefers-color-scheme: dark");
  });

  it("defines every colour token in both themes", () => {
    expect(lightTokens.length).toBeGreaterThan(20);
    expect(lightTokens.filter((name) => !darkTokens.has(name))).toEqual([]);
  });
});
