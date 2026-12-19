# Account Hardening Playbook

Interactive offline security toolkit for locking down a Google Account against real-time Adversary-in-the-Middle (AiTM) phishing proxies, remote Android wipe lockouts, carrier SIM swaps, and SSO takeovers.

**Live app:** https://eric-rolph.github.io/account-hardening-playbook/

Prefer plain text? Read the full 20-step checklist in [PLAYBOOK.md](PLAYBOOK.md).

## Five offline tools in one HTML file

[`index.html`](index.html) runs locally with zero external network requests:

1. **Hardening Checklist (`#checklist`):** 19 core steps across 5 phases (plus Step 20 for Creators and Google Workspace admins), incorporating practical browser, phone, Gmail, and backup controls from DISA Chrome STIG, DISA Android STIG, and CISA SCuBA baselines without enterprise jargon. Tailors instructions by hardening mode (Advanced Protection Program vs. manual hardware keys), six carrier profiles (AT&T, Verizon, T-Mobile, Google Fi, Other US/MVNO, International), and Android device toggles. Includes a **"Do Today (No Key Yet)"** filter, per-step time estimates, a hardware-key connector matcher, a **non-destructive local WebAuthn FIDO2 key tap tester** (consumes zero passkey slots), a copyable carrier support script, and a one-click `.ics` 6-month repeating calendar reminder.
2. **Lockout & Topology Map (`#auditor`):** Seven zero-knowledge architecture questions drive a **live SVG identity & blast-radius graph**. Trigger four simulated failures (*Account hijacked*, *Rogue extension*, *Phone wiped/lost*, *SIM swap*) to see what breaks and catch circular lockout loops before they trap you.
3. **Offline Link & OAuth Inspector (`#inspector`):** Paste a suspicious email link or Google OAuth consent URL without opening it. Enforced by `default-src 'none'` CSP (cannot fetch or connect to any pasted link), it parses the string locally to catch subdomain spoofing, `@` userinfo tricks, Punycode/homographs, URL shorteners, `access_type=offline` refresh tokens, and dangerous Gmail/Drive/YouTube OAuth scopes.
4. **Attack Replay & Drill (`#simulator`):** Interactive step-by-step side-by-side protocol replay contrasting **Phone Push Prompts vs. FIDO2 Hardware Keys** on an AiTM proxy, followed by six safe scenario drills (including rogue browser extensions) using reserved RFC 2606 `.example` hostnames.
5. **Phishing First Aid (`#triage`):** Checkable six-step containment guide for the first five minutes after a suspected phish, paired with two printable offline layouts: the **Offline Paper Recovery Sheet** and the one-page **Phishing First-Aid & Five Golden Rules Card**.

## Security guarantees and offline use

Open the [live page](https://eric-rolph.github.io/account-hardening-playbook/) or save [`index.html`](index.html) to disk and open it locally.

- **Zero external network requests:** No external scripts, stylesheets, web fonts, or tracking pixels, enforced by `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; ...">`.
- **Non-destructive FIDO2 key test:** The local WebAuthn test in Step 2 uses `authenticatorAttachment: "cross-platform"`, `residentKey: "discouraged"`, and `attestation: "none"` strictly in browser memory over HTTPS, consuming zero hardware-key passkey slots and transmitting nothing.
- **Automated CI verification:** Every push and PR runs [`scripts/verify-security.mjs`](scripts/verify-security.mjs) to enforce the strict CSP, verify zero external assets, check every outbound link against an explicit official-domain allowlist, run unit tests on the URL and OAuth forensic parser, and keep `index.html` synced with `PLAYBOOK.md`.
- **Local storage only:** Checkboxes, notes, and auditor state stay in browser `localStorage` with JSON export and import. Never enter passwords, PINs, or backup codes into notes.

## Independence and trademark notice

Account Hardening Playbook is an independent, community-maintained open-source guide. It is not affiliated with, sponsored by, or endorsed by Google LLC or any other company referenced in the documentation.

Google, Gmail, Google Account, Google Workspace, Google Fi, YouTube, Android, Find Hub, YubiKey, AT&T, Verizon, T-Mobile, Proton, Fastmail, Bitwarden, 1Password, Apple, iCloud, Cloudflare, and SimpleLogin are trademarks of their respective owners and appear in plain text solely to identify products and settings.

Security menus, carrier apps, and service policies change over time. Verify actions directly on official account portals before removing backup sign-in methods.

## Contributing and security reports

See [CONTRIBUTING.md](CONTRIBUTING.md) to propose carrier or menu updates and [SECURITY.md](SECURITY.md) for reporting vulnerabilities or inaccurate hardening advice.

## License

Released under the [MIT License](LICENSE).
