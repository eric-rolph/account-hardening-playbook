# Security Policy

## Security design of this tool

The interactive checklist in [`index.html`](index.html) is built as a single static file with:

- **Zero external network requests:** No third-party CDNs, fonts, scripts, or analytics beacons.
- **Strict Content Security Policy:** `default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none';`
- **Automated CI verification:** [`scripts/verify-security.mjs`](scripts/verify-security.mjs) runs on every push and pull request to verify the CSP, confirm zero external assets, enforce an explicit allowlist on outbound links (`myaccount.google.com`, `landing.google.com`, `fi.google.com`, `support.google.com`), validate inline JavaScript syntax, and check sync between `index.html` and `PLAYBOOK.md`.
- **No secret collection:** Checkboxes, auditor choices, drill progress, and notes stay strictly in browser `localStorage`. Users are reminded never to enter passwords, PINs, or backup codes into notes.
- **Explicit external link hosts:** Official portal links open in a new tab with `rel="noopener noreferrer"` and display the target hostname next to the label.

## Reporting issues

Please open a GitHub issue (or use GitHub's private vulnerability reporting if sensitive) if you spot:

1. **Web security issues** in `index.html` (XSS vectors, CSP regressions, unsafe JSON import handling, or unintended external requests).
2. **Inaccurate or dangerous hardening instructions** (for example, a Google Account setting change, an Advanced Protection recovery quirk, or a carrier lock menu change that could cause accidental lockout).
3. **Broken or changed official URLs.**

Do not post personal recovery codes, phone numbers, carrier PINs, or private account addresses in public issues.
