# Account Hardening Playbook

A checklist and five offline tools for protecting a Google Account from phishing, SIM swaps, remote
phone wipes and "Sign in with Google" takeovers.

**[Open the live app](https://eric-rolph.github.io/account-hardening-playbook/)** ·
[Read the 20 steps as plain text](PLAYBOOK.md)

> **Think you just approved a phish?** Go straight to
> [first aid in the app](https://eric-rolph.github.io/account-hardening-playbook/#triage) or
> [in plain text](PLAYBOOK.md#first-aid-if-you-think-you-just-approved-a-phish).

**Before you change anything:** security menus, carrier apps and service policies change over time. Verify
actions directly on official account portals before removing backup sign-in methods.

## Pick a tool

| I want to | Open |
| --- | --- |
| Secure my account step by step | [Hardening checklist](https://eric-rolph.github.io/account-hardening-playbook/#checklist) |
| See what breaks if I lose my phone or get SIM-swapped | [Lockout map](https://eric-rolph.github.io/account-hardening-playbook/#auditor) |
| Check a suspicious link without opening it | [Link inspector](https://eric-rolph.github.io/account-hardening-playbook/#inspector) |
| See how the attack works, and practise spotting it | [Attack replay and drill](https://eric-rolph.github.io/account-hardening-playbook/#simulator) |
| Respond to a suspected phish | [Phishing first aid](https://eric-rolph.github.io/account-hardening-playbook/#triage) |

No hardware security key yet? The checklist's **Do Today (No Key Yet)** filter shows what you can do now.

## What each tool does

### Hardening checklist

19 core steps in 5 phases, plus Step 20 for creators and Google Workspace admins. Each step has a time
estimate.

- **Fits your setup:** Advanced Protection Program or manual hardware keys, Android or not, and six carrier
  profiles (AT&T, Verizon, T-Mobile, Google Fi, other US/MVNO, international).
- **Helps you choose and test a key:** a connector matcher, and a tap test for FIDO2 hardware keys that uses
  none of the key's passkey slots.
- **Helps you follow through:** a carrier support script to copy, and a calendar file (`.ics`) with a
  reminder that repeats every 6 months.

The steps include practical browser, phone, Gmail and backup controls from the DISA Chrome STIG, DISA Android
STIG and CISA SCuBA baselines (US government security guides), without enterprise jargon.

### Lockout and topology map

Seven questions, none of which asks for a secret, draw a live map of how your account, phone, recovery email
and carrier depend on each other. Trigger one of four simulated failures (*Account hijacked*, *Rogue
extension*, *Phone wiped/lost*, *SIM swap*) to see what breaks, and catch circular lockout loops before they
trap you.

### Offline link and OAuth inspector

Paste a suspicious email link or a Google permission request (OAuth consent URL) without opening it. The page
reads the text locally, and its security policy stops it from fetching or connecting to the link. It looks for:

- subdomain spoofing, `@` userinfo tricks and URL shorteners
- lookalike characters (Punycode and homographs)
- `access_type=offline` refresh tokens
- dangerous Gmail, Drive and YouTube permissions

### Attack replay and drill

A step-by-step, side-by-side replay of **phone push prompts and FIDO2 hardware keys** against an
Adversary-in-the-Middle (AiTM) proxy, a fake sign-in page that relays what you type to the real one. Six safe
practice scenarios follow, including rogue browser extensions. They use reserved `.example` addresses
(RFC 2606).

### Phishing first aid

A six-step containment checklist for the first five minutes after a suspected phish. Two sheets to print go with
it: the **Offline Paper Recovery Sheet** and the one-page **Phishing First-Aid & Five Golden Rules Card**.

## Use it offline

Save [`index.html`](index.html) to disk and open it. Everything is in that one file.

The hardware key tap test is the exception. Browsers only allow it over HTTPS or on `http://localhost`, so use the
live page for that.

## Privacy and security

- **Never enter passwords, PINs, or backup codes into notes.** Checkboxes, notes and map answers stay in your
  browser's `localStorage`. You can export and import them as JSON.
- **Zero external network requests.** There are no external scripts, stylesheets, web fonts or tracking pixels.
  A strict Content Security Policy enforces this:
  `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; ...">`.
- **The key test is non-destructive.** It uses `authenticatorAttachment: "cross-platform"`,
  `residentKey: "discouraged"` and `attestation: "none"`, strictly in browser memory. It consumes zero passkey
  slots and transmits nothing.
- **Checked on every push to `main` and every pull request to it.**
  [`scripts/verify-security.mjs`](scripts/verify-security.mjs) enforces the policy above, verifies zero external
  assets, checks every outbound link against an explicit list of official domains, runs unit tests on the link
  inspector, and checks that all 20 steps are in both `index.html` and `PLAYBOOK.md`.

## Contributing and security reports

See [CONTRIBUTING.md](CONTRIBUTING.md) to propose carrier or menu updates, and [SECURITY.md](SECURITY.md) to
report vulnerabilities or inaccurate hardening advice.

## Independence and trademark notice

Account Hardening Playbook is an independent, community-maintained open-source guide. It is not affiliated with, sponsored by, or endorsed by Google LLC or any other company referenced in the documentation.

Google, Gmail, Google Account, Google Workspace, Google Fi, YouTube, Android, Find Hub, YubiKey, AT&T, Verizon, T-Mobile, Proton, Fastmail, Bitwarden, 1Password, Apple, iCloud, Cloudflare, and SimpleLogin are trademarks of their respective owners and appear in plain text solely to identify products and settings.

## License

Released under the [MIT License](LICENSE).
