#!/usr/bin/env node
/**
 * Automated supply-chain, CSP, outbound-link allowlist, syntax, and forensic-engine
 * unit test suite for Account Hardening Playbook. Zero third-party dependencies.
 */

import fs from 'node:fs';
import vm from 'node:vm';

const ALLOWED_LINK_HOSTS = new Set([
  'myaccount.google.com',
  'landing.google.com',
  'fi.google.com',
  'mail.google.com',
  'takeout.google.com',
  'support.google.com'
]);

const TOTAL_STEPS = 20;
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

// 3. Verify every clickable outbound link points only to allowlisted official HTTPS hosts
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

// 4. Verify inline <script> syntax AND run unit tests on the URL & OAuth forensic analyzer
const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (scriptMatches.length !== 1) {
  errors.push(`Expected exactly 1 inline <script> block, found ${scriptMatches.length}`);
} else {
  const code = scriptMatches[0][1];
  try {
    new vm.Script(code, { filename: 'index.html:inline-script' });

    const startIdx = code.indexOf('const SHORTENER_HOSTS = new Set');
    const endIdx = code.indexOf('// DATA: CARRIERS');
    if (startIdx === -1 || endIdx === -1) {
      errors.push('Could not locate pure URL analyzer section for unit testing');
    } else {
      const pureSnippet = code.slice(startIdx, endIdx) + '\n;({ analyzeSuspiciousUrl, getRegistrableDomain, SAMPLE_URLS });';
      const sandbox = { URL, Set, RegExp, String, Object };
      const { analyzeSuspiciousUrl, SAMPLE_URLS } = vm.runInNewContext(pureSnippet, sandbox);

      const tSub = analyzeSuspiciousUrl(SAMPLE_URLS.subdomain);
      if (tSub.verdict !== 'danger' || tSub.rootDomain !== 'analytics-partner-verify.example') {
        errors.push(`Unit test failed (subdomain spoof): got verdict=${tSub.verdict}, root=${tSub.rootDomain}`);
      }

      const tUser = analyzeSuspiciousUrl(SAMPLE_URLS.userinfo);
      if (tUser.verdict !== 'danger' || tUser.host !== 'media-sponsor-login.example') {
        errors.push(`Unit test failed (@ userinfo spoof): got verdict=${tUser.verdict}, host=${tUser.host}`);
      }

      const tHomo = analyzeSuspiciousUrl(SAMPLE_URLS.homograph);
      if (tHomo.verdict !== 'danger') {
        errors.push(`Unit test failed (homograph/punycode): got verdict=${tHomo.verdict}`);
      }

      const tOauth = analyzeSuspiciousUrl(SAMPLE_URLS.oauth);
      if (tOauth.verdict !== 'danger' || !tOauth.oauth || tOauth.oauth.accessType !== 'offline' || tOauth.oauth.scopes.length !== 3) {
        errors.push(`Unit test failed (OAuth scope decoder): got verdict=${tOauth.verdict}`);
      }

      const tUpload = analyzeSuspiciousUrl('https://accounts.google.com/o/oauth2/v2/auth?client_id=123.apps.googleusercontent.com&scope=https://www.googleapis.com/auth/youtube.upload');
      if (!tUpload.oauth || tUpload.oauth.scopes.length !== 1 || tUpload.oauth.scopes[0].severity !== 'med') {
        errors.push(`Unit test failed (narrower youtube.upload scope shadowed): got ${JSON.stringify(tUpload.oauth)}`);
      }

      const tThirdPartyScope = analyzeSuspiciousUrl('https://accounts.google.com/o/oauth2/v2/auth?scope=https://example.com/profile-sync');
      if (!tThirdPartyScope.oauth || !tThirdPartyScope.oauth.scopes[0].label.startsWith('Unlisted')) {
        errors.push(`Unit test failed (third-party scope false positive): got ${JSON.stringify(tThirdPartyScope.oauth)}`);
      }

      const tOpenRedirect = analyzeSuspiciousUrl('https://accounts.google.com/Logout?continue=https://phishing.example/login');
      if (tOpenRedirect.verdict === 'ok' || !tOpenRedirect.findings.some(f => f.text.includes('phishing.example'))) {
        errors.push(`Unit test failed (Google open-redirect bypass): got verdict=${tOpenRedirect.verdict}`);
      }

      const tUserContent = analyzeSuspiciousUrl('https://sites.google.com/view/account-recovery-check');
      if (tUserContent.verdict === 'ok') {
        errors.push(`Unit test failed (sites.google.com given ok verdict): got verdict=${tUserContent.verdict}`);
      }

      const tJs = analyzeSuspiciousUrl('javascript:alert(1)');
      if (tJs.verdict !== 'danger') {
        errors.push(`Unit test failed (javascript: URI): got verdict=${tJs.verdict}`);
      }

      const tLegit = analyzeSuspiciousUrl('https://myaccount.google.com/security');
      if (tLegit.verdict !== 'ok' || tLegit.rootDomain !== 'google.com') {
        errors.push(`Unit test failed (clean Google URL): got verdict=${tLegit.verdict}, root=${tLegit.rootDomain}`);
      }
    }
  } catch (err) {
    errors.push(`JavaScript syntax or unit test error in index.html: ${err.message}`);
  }
}

// 5. Verify Step IDs 1..20 exist in both index.html and PLAYBOOK.md
for (let step = 1; step <= TOTAL_STEPS; step++) {
  const inHtml = new RegExp(`id:\\s*${step},\\s*\\r?\\n\\s*pillar:\\s*[1-5]`).test(html);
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

console.log(`Security verification PASSED (${urlMatches.length} outbound links allowlisted, 10 URL/OAuth forensic unit tests passed, ${TOTAL_STEPS} steps synced, strict CSP intact, zero external assets).`);
