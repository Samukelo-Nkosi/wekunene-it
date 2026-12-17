import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const homepage = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");

describe("built homepage", () => {
  it("renders the South African locale, page title, and primary headline", () => {
    expect(homepage).toContain('<html lang="en-ZA">');
    expect(homepage).toContain("Wekunene IT | Practical Digital Solutions");
    expect(homepage).toContain("Good technology should make work");
    expect(homepage).toContain("feel simpler.");
  });

  it("keeps pricing and service navigation available", () => {
    expect(homepage).toContain('href="/pricing"');
    expect(homepage).toContain('href="/services"');
  });
});
