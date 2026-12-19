# Account Hardening Playbook

Interactive checklist, lockout-loop auditor, and safe phishing drill for locking down a Google Account against real-time Adversary-in-the-Middle (AiTM) phishing proxies, remote Android wipe lockouts, carrier SIM swaps, and SSO takeovers.

**Live app:** https://eric-rolph.github.io/account-hardening-playbook/

Prefer plain text? Read the full checklist directly in [PLAYBOOK.md](PLAYBOOK.md).

## What is inside

Modern account takeovers chain four failures together: a live phishing proxy captures your password and number-matching prompt, triggers a remote factory reset on a linked Android phone, deletes cloud-stored backup codes, and pivots through "Sign in with Google" links and SMS recovery.

[`index.html`](index.html) packs four offline tools into a single static HTML file:

1. **Hardening Checklist (15 core steps + Step 16 for Creators / Workspace):** Tailors steps to Personal vs. Creator/Workspace accounts, Google's Advanced Protection Program vs. manual hardware keys, six carrier profiles (AT&T, Verizon, T-Mobile, Google Fi, Other US/MVNO, International), and Android Find Hub exposure. Includes a hardware-key connector matcher, live browser WebAuthn capability check, copyable carrier support script, and one-click `.ics` 6-month calendar audit reminder.
2. **Lockout & Loop Auditor:** Six zero-knowledge architecture questions (no emails, passwords, or secrets entered) that test your setup against four disaster scenarios and detect hidden circular lockout loops before they trap you.
3. **Phishing & Attack Drill:** Five interactive, safe simulations using reserved RFC 2606 `.example` domains covering realistic sponsor analytics lures, number-matching push traps vs. FIDO2 origin checks, "Try another way" downgrades, over-scoped OAuth permissions, and Android remote-wipe cascades.
4. **Phishing First Aid:** Interactive six-step emergency containment checklist for the first five minutes after a suspected phish, paired with a printable one-page desk/family reference card alongside the printable Offline Paper Recovery Sheet.

## Security guarantees and offline use

Open the [live page](https://eric-rolph.github.io/account-hardening-playbook/) or save [`index.html`](index.html) locally and open it from disk.

- **Zero external network requests:** No external scripts, stylesheets, web fonts, or tracking pixels, enforced by `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; ...">`.
- **Automated CI verification:** Every commit runs [`scripts/verify-security.mjs`](scripts/verify-security.mjs) to prove the strict CSP holds, no external assets exist, every outbound link belongs to an explicit allowlist of official Google portals, and `index.html` stays in sync with `PLAYBOOK.md`.
- **Local storage only:** Progress, notes, and auditor answers stay in browser `localStorage`, with JSON export and import. Never enter passwords, PINs, or backup codes into notes.

## Independence and trademark notice

Account Hardening Playbook is an independent, community-maintained open-source guide. It is not affiliated with, sponsored by, or endorsed by Google LLC or any other company referenced in the documentation.

Google, Gmail, Google Account, Google Workspace, Google Fi, YouTube, Android, Find Hub, YubiKey, AT&T, Verizon, T-Mobile, Proton, Fastmail, Bitwarden, 1Password, Apple, iCloud, Cloudflare, and SimpleLogin are trademarks of their respective owners and appear in plain text solely to identify products and settings.

Security menus, carrier apps, and service policies change over time. Verify actions directly on official account portals before removing backup sign-in methods.

## Contributing and security reports

Carrier app screens and account settings move regularly. See [CONTRIBUTING.md](CONTRIBUTING.md) to propose updates and [SECURITY.md](SECURITY.md) for reporting vulnerabilities or inaccurate hardening advice.

## License

Released under the [MIT License](LICENSE).
