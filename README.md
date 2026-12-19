# Account Hardening Playbook

Interactive checklist and offline field guide for locking down a Google Account against real-time Adversary-in-the-Middle (AiTM) phishing proxies, remote Android wipe lockouts, carrier SIM swaps, and SSO takeovers.

**Live checklist:** https://eric-rolph.github.io/account-hardening-playbook/

Prefer plain text? Read the full checklist directly in [PLAYBOOK.md](PLAYBOOK.md).

## What this covers

Modern account takeovers rarely rely on guessing a password. An attacker runs a live phishing proxy that relays your password and phone number-matching prompt in real time, takes over the session, triggers a remote factory reset on a linked Android device, wipes stored backup codes, and pivots through "Sign in with Google" links and SMS recovery.

The playbook breaks that chain across four phases (15 steps):

1. **Phishing-resistant sign-in:** Acquire and register at least two FIDO2 hardware security keys, lock down weak 2FA fallbacks (Advanced Protection Program or manual hardening), and test the backup key in a private window.
2. **Recovery isolation and anti-lockout defense:** Prepare offline recovery anchored outside Google services (offline backup key path for Advanced Protection, or printed 8-digit backup codes for manual mode), point recovery email to an isolated provider, decouple critical 2FA from Android Find Hub remote-wipe risk, and revoke stale device sessions.
3. **Carrier locks and SIM-swap defense:** Enable SIM-swap and port-out locks (tailored steps for AT&T, Verizon, T-Mobile, Google Fi, other US MVNOs, and international carriers), set a unique carrier PIN, and move banking and domain accounts off SMS 2FA.
4. **Blast-radius control and sign-in hygiene:** Revoke unused OAuth apps, disconnect sensitive services from Google SSO, separate public contact email from your core login using aliases, verify your password manager has no circular Google dependency, and adopt a bookmark-only sign-in rule.

## Using the interactive checklist

Open the [live page](https://eric-rolph.github.io/account-hardening-playbook/) or download [`index.html`](index.html) and open it directly from disk.

- **Single self-contained HTML file:** No build step, no external scripts, no remote fonts, and zero external network requests, enforced by a `<meta http-equiv="Content-Security-Policy">` header (`default-src 'none'`).
- **Tailored instructions:** Switch between Google's Advanced Protection Program and manual hardware-key hardening, pick your mobile carrier, and toggle Android-specific guidance.
- **Local persistence and JSON export:** Progress and notes save only in your browser's `localStorage`, with JSON export and import for moving between browsers. Never type passwords, PINs, or backup codes into notes.
- **Printable offline recovery sheet:** Generates a blank, pen-friendly single-page paper sheet matched to your chosen mode and carrier.
- **Phishing first aid:** Includes a five-step triage checklist if you suspect you just approved a phishing prompt.

## Independence and trademark notice

Account Hardening Playbook is an independent, community-maintained open-source guide. It is not affiliated with, sponsored by, or endorsed by Google LLC or any other company referenced in the documentation.

Google, Gmail, Google Account, Google Fi, YouTube, Android, Find Hub, YubiKey, AT&T, Verizon, T-Mobile, Proton, Fastmail, Bitwarden, 1Password, Apple, iCloud, Cloudflare, and SimpleLogin are trademarks of their respective owners and appear in plain text solely to identify products and settings.

Security menus, carrier app layouts, and service policies change over time. Verify actions directly on official account portals before removing recovery methods.

## Contributing and security reports

Carrier app screens and account settings move regularly. See [CONTRIBUTING.md](CONTRIBUTING.md) to propose updates and [SECURITY.md](SECURITY.md) for reporting vulnerabilities or inaccurate hardening advice.

## License

Released under the [MIT License](LICENSE).
