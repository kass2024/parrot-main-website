import { readFile } from "node:fs/promises";
import { CI4_LANDING_NEW, CI4_LANDING_PAGE_DIR } from "@/lib/ci4/paths";
import path from "node:path";

function stripPhp(input: string): string {
  // Remove PHP blocks entirely.
  return input
    .replace(/<\?(?:php)?[\s\S]*?\?>/gi, "")
    .replace(/<\?=[\s\S]*?\?>/gi, "");
}

function normalizeUrls(input: string): string {
  return input
    // <?= base_url(); ?>assets/...  -> /assets/...
    .replace(/base_url\(\)\s*;\s*\?>\s*assets\//gi, "assets/")
    // common patterns in echoed HTML already stripped can leave "assets/" only; ensure leading slash
    .replace(/(^|["'(])assets\//g, "$1/assets/")
    // base_url('Route') -> /Route
    .replace(/base_url\(\s*['"]([^'"]+)['"]\s*\)/gi, "/$1");
}

function extractBodyHtml(input: string): string {
  const lower = input.toLowerCase();
  const bodyOpen = lower.indexOf("<body");
  if (bodyOpen === -1) return input;
  const bodyStart = lower.indexOf(">", bodyOpen);
  const bodyClose = lower.lastIndexOf("</body>");
  if (bodyStart === -1) return input;
  const end = bodyClose === -1 ? input.length : bodyClose;
  return input.slice(bodyStart + 1, end);
}

function removeScriptsAndStyles(input: string): string {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "");
}

export async function readCi4LandingNew(): Promise<string> {
  const raw = await readFile(CI4_LANDING_NEW, "utf8");
  const noPhp = normalizeUrls(stripPhp(raw));
  const body = extractBodyHtml(noPhp);
  return removeScriptsAndStyles(body).trim();
}

export async function readCi4LandingPageView(viewFile: string): Promise<string> {
  const full = path.join(CI4_LANDING_PAGE_DIR, viewFile);
  const raw = await readFile(full, "utf8");
  const noPhp = normalizeUrls(stripPhp(raw));
  const body = extractBodyHtml(noPhp);
  return removeScriptsAndStyles(body).trim();
}

