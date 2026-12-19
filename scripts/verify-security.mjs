#!/usr/bin/env node
/**
 * Automated supply-chain, CSP, outbound-link allowlist, and syntax verification
 * for Account Hardening Playbook. Runs with zero third-party dependencies.
 */

import fs from 'node:fs';
import vm from 'node:vm';

const ALLOWED_LINK_HOSTS = new Set([
  'myaccount.google.com',
  'landing.google.com',
  'fi.google.com',
  'support.google.com'
]);

const errors = [];
const html = fs.readFileSync('index.html', 'utf8');
const playbookMd = fs.readFileSync('PLAYBOOK.md', 'utf8');

// 1. Verify strict Content-Security-Policy meta tag
const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
if (!cspMatch) {
  errors.push('Missing Content-Security-Policy <meta> tag in index.html');
} else {
  const csp = cspMatch[1];
  for (const required of ["default-src 'none'", "base-uri 'none'", "form-action 'none'"]) {
    if (!csp.includes(required)) {
      errors.push(`CSP missing required directive: ${required}`);
    }
  }
}

// 2. Verify zero external script/stylesheet/font/image/iframe tags
const forbiddenAssetPatterns = [
  /<script[^>]+src\s*=/i,
  /<link[^>]+rel\s*=\s*["']?(?:stylesheet|preconnect|preload|dns-prefetch)/i,
  /<img[^>]+src\s*=\s*["']?https?:/i,
  /<iframe/i,
  /url\(\s*["']?https?:/i
];
for (const rx of forbiddenAssetPatterns) {
  const m = html.match(rx);
  if (m) {
    errors.push(`Forbidden external resource reference detected in index.html: ${m[0]}`);
  }
}

// 3. Verify every outbound href in index.html points only to allowlisted official HTTPS hosts
const urlMatches = [...html.matchAll(/url:\s*'([^']+)'|href="(https?:\/\/[^"]+)"/g)];
for (const m of urlMatches) {
  const rawUrl = m[1] || m[2];
  if (!rawUrl || rawUrl.startsWith('#')) continue;
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    errors.push(`Invalid outbound URL in index.html: ${rawUrl}`);
    continue;
  }
  if (parsed.protocol !== 'https:') {
    errors.push(`Non-HTTPS outbound URL detected: ${rawUrl}`);
  }
  if (!ALLOWED_LINK_HOSTS.has(parsed.hostname)) {
    errors.push(`Outbound URL host not on official allowlist (${parsed.hostname}): ${rawUrl}`);
  }
}

// 4. Verify inline <script> syntax parses cleanly
const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (scriptMatches.length !== 1) {
  errors.push(`Expected exactly 1 inline <script> block, found ${scriptMatches.length}`);
} else {
  try {
    new vm.Script(scriptMatches[0][1], { filename: 'index.html:inline-script' });
  } catch (err) {
    errors.push(`JavaScript syntax error in index.html: ${err.message}`);
  }
}

// 5. Verify Step IDs 1..16 exist in both index.html and PLAYBOOK.md
for (let step = 1; step <= 16; step++) {
  const inHtml = new RegExp(`id:\\s*${step},\\s*\\r?\\n\\s*pillar:\\s*[1-4]`).test(html);
  const inMd = new RegExp(`^###\\s+Step\\s+${step}\\b`, 'm').test(playbookMd);
  if (!inHtml) errors.push(`Step ${step} missing from index.html`);
  if (!inMd) errors.push(`Step ${step} missing from PLAYBOOK.md`);
}

// 6. Verify no deprecated "10-digit backup codes" typo returns
if (/10-digit/i.test(html) || /10-digit/i.test(playbookMd)) {
  errors.push('Found inaccurate "10-digit" backup code phrasing (Google backup codes are 8-digit)');
}

// 7. Verify trademark/non-affiliation disclaimer is present in index.html and PLAYBOOK.md
if (!/not affiliated with, sponsored by, or endorsed by Google LLC/i.test(html)) {
  errors.push('Missing independence / non-affiliation notice in index.html');
}
if (!/not affiliated with, sponsored by, or endorsed by Google LLC/i.test(playbookMd)) {
  errors.push('Missing independence / non-affiliation notice in PLAYBOOK.md');
}

if (errors.length > 0) {
  console.error('Security verification FAILED:\n' + errors.map(e => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`Security verification PASSED (${urlMatches.length} outbound links verified against allowlist, 16 steps synced, strict CSP intact, zero external assets).`);
