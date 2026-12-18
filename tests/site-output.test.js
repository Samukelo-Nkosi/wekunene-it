import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";

const homepage = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const pricingPage = readFileSync(new URL("../dist/pricing/index.html", import.meta.url), "utf8");
const servicesPage = readFileSync(new URL("../dist/services/index.html", import.meta.url), "utf8");
const aboutPage = readFileSync(new URL("../dist/about/index.html", import.meta.url), "utf8");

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

  it("builds every required route", () => {
    for (const route of ["about", "pricing", "processes", "projects", "services"]) {
      expect(existsSync(new URL(`../dist/${route}/index.html`, import.meta.url))).toBe(true);
    }
  });

  it("preserves the published pricing figures and FAQ content", () => {
    expect(pricingPage).toContain("R2,000");
    expect(pricingPage).toContain("R5,000");
    expect(pricingPage).toContain("From R250");
    expect(pricingPage).toContain("How does the R250/month Website &amp; Support subscription work?");
  });

  it("preserves the quote form contract, contact link, and About timeline", () => {
    expect(servicesPage).toContain('action="https://api.web3forms.com/submit"');
    expect(servicesPage).toContain('name="access_key"');
    expect(servicesPage).toContain('name="phone"');
    expect(servicesPage).toContain('href="https://wa.me/27651981467');
    expect(aboutPage).toContain("2014 · THE FOUNDATION");
    expect(aboutPage).toContain("DECEMBER 2026 · DIGITAL EXPANSION");
  });
});
