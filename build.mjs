// Usage: EVENTS_PASSWORD='...' node build.mjs
// Inlines data/events.json into the template, then encrypts it with StatiCrypt -> docs/index.html
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
const data = JSON.parse(readFileSync("data/events.json", "utf8"));
const tpl = readFileSync("src/template.html", "utf8");
const json = JSON.stringify(data).replace(/</g, "\\u003c");
mkdirSync("build", { recursive: true });
writeFileSync("build/index.html", tpl.replace("/*__DATA__*/null", () => json));
if (process.argv.includes("--plain")) { console.log("Wrote UNENCRYPTED build/index.html (local preview only; never publish)"); process.exit(0); }
const pw = process.env.EVENTS_PASSWORD;
if (!pw) { console.error("Set EVENTS_PASSWORD."); process.exit(1); }
if (pw.length < 12) console.warn("Warning: short password; consider a longer passphrase.");
rmSync("docs", { recursive: true, force: true });
execFileSync("npx", ["--yes", "staticrypt", "build/index.html", "-p", pw, "-d", "docs",
  "--short", "--template-title", "Cell Science Events Hub",
  "--template-instructions", "Enter the password to view the events hub.",
  "--remember", "30"], { stdio: "inherit" });
console.log("Encrypted site written to docs/index.html");
