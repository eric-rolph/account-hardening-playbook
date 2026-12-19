# Account Hardening Playbook (Markdown Edition)

An independent, step-by-step security checklist for hardening a Google Account against real-time phishing proxies, post-login browser/extension hijacks, remote Android wipe lockouts, carrier SIM swaps, and SSO takeover cascades. Incorporates practical consumer-friendly controls from DISA Chrome STIG, DISA Android STIG, and CISA SCuBA Google Workspace baselines.

> **Interactive web version (zero external requests, live blast-radius topology map, URL & OAuth inspector, local FIDO2 key tester, 6-scenario drill, printable sheets, `.ics` audit reminder):**
> https://eric-rolph.github.io/account-hardening-playbook/ (or open `index.html` locally offline)

---

## First Aid: If You Think You Just Approved a Phish

Act in this order from a clean device you already trust:

1. **Change your Google Account password immediately:** Type `myaccount.google.com/security` directly into a clean browser and set a new, unique password.
2. **Sign out all unknown devices:** Open `myaccount.google.com/device-activity` and sign out every session you do not physically hold in front of you.
3. **Inspect recovery settings and security keys:** Check `myaccount.google.com/recovery/email`, your recovery phone, and `Passkeys and security keys`. Remove anything you did not add.
4. **Revoke unknown OAuth apps and check Gmail filters:** Check `myaccount.google.com/connections`. In Gmail settings, inspect **Forwarding and POP/IMAP**, **Filters and Blocked Addresses**, and **Accounts and Import (Mail Delegation)**.
5. **Check Android Find Hub and Brand Account / Workspace roles:** Verify no remote lock or erase command was sent and check YouTube Brand Account permissions or Workspace admin logs for newly added managers.
6. **Check linked accounts:** Review recent activity on financial, domain, or social services that used Google SSO or sent password resets to that inbox.

---

## Phase 1: Phishing-Resistant Sign-In

Stops real-time Adversary-in-the-Middle (AiTM) phishing proxies that defeat push and number-matching prompts.

### Step 1 — Acquire at least two FIDO2 hardware security keys `[Critical]`
- Buy at least two FIDO2-compatible hardware keys directly from the manufacturer or an authorized reseller (examples: Yubico Security Key NFC / YubiKey 5 Series, Google Titan Security Key, Token2, SoloKeys).
- Match your connectors (USB-C + NFC covers most laptops and phones; add USB-A if needed; NFC works directly on iPhone 7 and newer). Most people only need the ~$25–$30 FIDO2-only key rather than the ~$55+ multi-protocol model.
- Assign **Key 1** to daily carry and **Key 2** to strictly offline storage (safe, lockbox, or trusted off-site location).
- **Why push prompts fail:** Tapping a matching number on your phone is push 2FA, not a passkey. A live phishing proxy relays the prompt while you sit on a lookalike domain. A FIDO2 hardware key validates the real domain cryptographically and refuses to sign on spoofed hosts. Unlike a phone, a physical key cannot be remotely wiped.
- *Standards reference:* CISA SCuBA `GWS.COMMONCONTROLS.1.1v1` & NIST SP 800-63B AAL3.

### Step 2 — Register both physical keys on your Google Account `[Critical]`
- **Where to go:** `https://myaccount.google.com/security` → *How you sign in to Google* → *Passkeys and security keys*
- Register Key 1 and give it a clear label (for example, `Daily USB-C Key`).
- Immediately register Key 2 (`Safe Backup Key`).
- Confirm your account password is unique, long, and stored only in an independent password manager.

### Step 3 — Lock down weak 2FA fallbacks `[Critical]`
Choose the mode that matches your workflow:

- **Option A — Advanced Protection Program (Strongest):**
  - **Where to go:** `https://landing.google.com/advancedprotection/`
  - Enroll using your **two physical FIDO2 hardware keys** (not solely a phone passkey, which remains vulnerable to device loss or wipe).
  - Blocks phishable 2FA fallbacks (SMS, voice, standard push prompts), blocks unverified third-party apps from reading Gmail/Drive, turns on deep Gmail phishing checks, and enforces stricter Chrome download screening.
  - Trade-offs: Unverified email clients or niche OAuth apps requesting broad Gmail/Drive permissions are blocked; losing all keys requires a multi-day identity verification recovery process (or admin recovery on Google Workspace).
- **Option B — Manual Hardware Key Hardening (Flexible):**
  - **Where to go:** `https://myaccount.google.com/signinoptions/twosv`
  - Remove SMS and voice phone numbers as second-step methods after confirming both keys work. Never check *"Don't ask again on this device"* on shared or secondary machines.
  - Trade-off: Keeps full third-party OAuth compatibility, but Google may still offer Google Prompts on signed-in phones. Treat any unexpected sign-in prompt as an active phishing attempt and deny it.
- *Standards reference:* CISA SCuBA `GWS.COMMONCONTROLS.1.3v1` (No SMS/Voice MFA) & `1.5v1` (Limit trusted devices).

### Step 4 — Test your offline backup key in a private browser window `[High]`
- Open a fresh Incognito/Private window with your phone locked or in another room.
- Type `accounts.google.com` directly and complete a full sign-in using **Key 2 only**.
- Sign out, close the private window, and return Key 2 to offline storage.

---

## Phase 2: Browser, Device & Legacy-Access Lockdown

Closes the post-login gaps that hardware keys alone do not cover: rogue browser extensions, cookie-stealing malware, Gmail backdoors, and phone lock-screen leaks.

### Step 5 — Lock down browser extensions, profiles, and hardware-bound cookies (DBSC) `[Critical]`
- **Where to go:** `chrome://extensions` & Chrome `Settings → Privacy and security → Safe Browsing → Enhanced protection`
- **Strip untrusted extensions:** Even with two hardware keys, a malicious or hijacked extension runs inside your already-signed-in browser session. Remove unnecessary extensions—or keep a dedicated, zero-extension browser profile strictly for Google, YouTube, and banking.
- **Turn off the built-in browser password manager:** Keep credentials in your independent password manager rather than browser autofill.
- **Keep Chrome updated for Device Bound Session Credentials (DBSC):** Chrome 146+ (Windows TPM) and Chrome 147+ (macOS Secure Enclave) bind Google session cookies to device hardware so stolen cookies from infostealers expire before attackers can replay them elsewhere.
- **Turn on Enhanced Safe Browsing** for real-time phishing site and download screening.
- *Standards reference:* DISA Chrome STIG (`V-221562`, `V-221567`, `V-221580`, `V-245539`) & Chrome DBSC.

### Step 6 — Close Gmail backdoors: POP/IMAP, App Passwords, forwarding, and delegates `[Critical]`
- **Where to go:** Gmail Settings → *See all settings* → *Forwarding and POP/IMAP*, *Filters and Blocked Addresses*, and *Accounts and Import* (`https://mail.google.com/mail/u/0/#settings/fwdandpop`)
- **Disable POP and IMAP** if you only use Gmail in the browser or official Gmail app.
- **Verify automatic forwarding is OFF** and inspect **Filters** for hidden rules that forward mail or auto-trash security alerts.
- **Inspect Mail Delegation** (*Accounts and Import → Grant access to your account*) to confirm zero unknown delegates exist.
- **Delete unused App Passwords** under Google Account Security—each static 16-character App Password bypasses 2-Step Verification completely.
- *Standards reference:* CISA SCuBA Gmail Baseline (`GWS.GMAIL.1.1v1`, `9.1v1`, `11.1v1`).

### Step 7 — Harden phone lock screen, unknown apps, and USB debugging (ADB) `[High for Android / Recommended]`
- **Hide sensitive notifications on the lock screen:** On Android, go to `Settings → Notifications → Notifications on lock screen` (or `Lock screen → Privacy`) and choose **Show sensitive content only when unlocked** (on iPhone: `Show Previews → When Unlocked`). Prevents shoulder-surfing 2FA codes and password resets off a locked screen.
- **Keep Developer Options and USB debugging (ADB) OFF (Android):** Modern Android builds enforce developer verification and a 24-hour cooldown for unverified app sideloading, but ADB bypasses those safeguards. Never turn on Developer Options or USB debugging at someone's request on a call or chat.
- **Block unknown app installs & shorten lock timeout:** Install apps only from official stores, keep Play Protect active, and set screen auto-lock to 1–2 minutes with a strong 6+ digit or alphanumeric passcode.
- *Standards reference:* DISA Android 15/16/17 STIG (`V-284691`, `V-284693`, `V-284697`, `V-284703`).

---

## Phase 3: Recovery Isolation & Data Resilience

Breaks the lockout loop where a wiped phone, compromised inbox, or sudden account freeze traps you out or destroys irreplaceable files.

### Step 8 — Secure your offline recovery fallback `[Critical]`
- **If using Advanced Protection Program:** Google disables downloadable 8-digit backup codes by design so attackers cannot phish static codes. Verify your offline backup hardware key is stored separately from your daily key (consider a third key off-site) and document key locations and recovery contacts on paper offline.
- **If using Manual Hardware Keys:** Open `https://myaccount.google.com/signinoptions/twosv` → **Backup codes**, generate 10 single-use **8-digit** backup codes, and print or hand-write them on paper stored in a safe (and optionally in an independent password manager). **Never** store backup codes in Gmail, Google Drive, Google Keep, or Google Photos.

### Step 9 — Set an isolated recovery email on a separate provider `[Critical]`
- **Where to go:** `https://myaccount.google.com/recovery/email` (and review `https://myaccount.google.com/recovery/phone`)
- Use an email account hosted completely outside Google (such as Proton Mail, Fastmail, Tuta, or a dedicated domain you control).
- Protect that isolated mailbox with its own unique password and your same two FIDO2 hardware keys.
- Avoid circular recovery loops: do not point the isolated mailbox's recovery back to your Gmail address.

### Step 10 — Audit Android Find Hub remote-wipe exposure `[Critical for Android users]`
- **Where to go:** Android `Settings → Google → All services → Find Hub` (on older Android builds: `Find My Device`)
- **The risk:** If an attacker hijacks your Google Account, Find Hub can trigger a remote factory reset on a linked Android phone, wiping local passkeys and local authenticator apps in seconds.
- **Primary fix:** Ensure *no* critical 2FA method or passkey exists exclusively on that Android phone. Keep primary sign-in on physical FIDO2 keys and TOTP codes in an independent cross-device password manager or authenticator with encrypted offline backups.
- **Secondary check:** Review `Allow device to be located` and remote lock/erase settings consciously, weighing physical theft protection against remote-wipe risk.

### Step 11 — Audit signed-in devices and revoke stale sessions `[High]`
- **Where to go:** `https://myaccount.google.com/device-activity`
- Sign out old laptops, retired phones, work computers, and unrecognized browser sessions. Active session cookies remain valid until explicitly signed out.

### Step 12 — Keep an offline backup of irreplaceable Google data (Takeout) `[Recommended]`
- **Where to go:** `https://takeout.google.com/`
- Periodically export irreplaceable Drive documents, family Photos, Contacts, and essential Mail archives onto an encrypted external drive or independent backup—protecting availability even if an attacker deletes files or an account is frozen during recovery.
- *Standards reference:* NIST SP 800-53 CP-9 (Availability / System Backup).

---

## Phase 4: Carrier Locks & SIM-Swap Defense

Stops attackers from stealing your phone number to hijack banking codes or SMS password resets. Under FCC rules, US wireless carriers must offer free SIM-swap and port-out protections; exact app menu labels change periodically.

### Step 13 — Enable carrier SIM-swap lock and port-out / number lock `[Critical]`
- **AT&T:** Open the **myAT&T app** on an active plan device → Profile/Person icon → **Wireless account lock** → Swipe to lock and confirm via SMS.
- **Verizon:** Open the **My Verizon app** → **Me** → **Edit profile and settings** (or Security) → Enable both **SIM Protection** and **Number Lock** for every line.
- **T-Mobile:** Open the **T-Life app** (or web portal) and enable **both**:
  1. *SIM Protection:* Manage/Account → Settings gear → Security → **SIM Protection** → Toggle ON and save.
  2. *Port Out Protection:* Account → See Plans / Manage add-ons → select each line → add free **Port Out Protection** → submit.
- **Google Fi:** Complete Phases 1 and 3 (hardware keys & isolated recovery) **first**, then open `https://fi.google.com/account` → *Phone settings* → *Privacy & security* → **Number lock** → Toggle ON. *(Locking Google Fi before securing Google Account recovery can trap your phone number if you lose account access.)*
- **Other US / MVNO:** Look in your carrier app for *Number Lock*, *Line Lock*, *Port-Out Freeze*, or *SIM Swap Lock*, or call support to activate both locks on every line.
- **International:** Ask your operator for SIM-change blocks, eSIM reissue locks, and port-out authorization controls (such as UK PAC codes or transfer PINs), and prioritize Step 15.

### Step 14 — Set a unique, non-sequential carrier Account PIN `[High]`
- Replace default or guessable PINs (birth years, ZIP codes, last 4 of SSN) with the longest random passcode your carrier supports (6–15 digits/characters where allowed).
- Store it inside your independent password manager.
- *T-Mobile note:* Changing your Account PIN in T-Life typically requires being on T-Mobile cellular data with Wi-Fi and VPN disabled.

### Step 15 — Move high-value financial and domain accounts off SMS 2FA `[High]`
- Prioritize banks, brokerages, retirement accounts, domain registrars, DNS/cloud hosting, and tax portals.
- Switch from SMS text codes to FIDO2 hardware keys or app-based TOTP stored outside Google.

---

## Phase 5: Blast-Radius Control & Sign-In Hygiene

Prevents a single compromised inbox from cascading across every linked service.

### Step 16 — Revoke unnecessary OAuth apps and unlink "Sign in with Google" `[Critical]`
- **Where to go:** `https://myaccount.google.com/connections`
- Revoke stale or unrecognized OAuth integrations—especially anything with Gmail, Drive, Contacts, or YouTube scopes.
- Migrate critical services (finance, domains, hosting, work tools, social accounts, password managers) to standalone logins with unique generated passwords.

### Step 17 — Separate public email addresses from your core login identity `[High]`
- Never list your primary login email on public bios, business inquiry pages, sponsorship contacts, forums, or newsletters.
- Use a dedicated public mailbox or per-service masked email aliases (SimpleLogin, Fastmail Masked Email, Cloudflare Email Routing, addy.io, or iCloud Hide My Email).

### Step 18 — Verify your independent password manager has zero Google dependency `[High]`
- Confirm your vault (Bitwarden, 1Password, Proton Pass, KeePassXC, etc.) does not rely on Gmail for login, 2FA, or account recovery.
- Register both FIDO2 hardware keys on your password manager and store its printed Emergency Kit or recovery key offline alongside your recovery sheet.

### Step 19 — Adopt a bookmark-only and zero-OAuth-by-email rule `[Recommended]`
- Bookmark core dashboards (`myaccount.google.com`, `studio.youtube.com`, banks, registrars) directly in your browser.
- Never enter credentials, tap a security key, or approve an OAuth analytics/permissions request by clicking a link in an email or chat message.
- When a partner legitimately needs reports or dashboard access, open your own bookmark and export a PDF/screenshot or assign a scoped role directly inside the official dashboard.

### Step 20 — Separate Super Admin / Brand Account Owner & enforce domain spoofing controls `[Critical for Creators & Workspace]`
- **YouTube creators:** Put your channel on a Brand Account. Assign *Primary Owner* to a dedicated hardened account whose email is never published or used for daily web browsing, and grant *Manager* or *Editor* role to your daily upload account (Managers cannot delete the channel or transfer ownership).
- **Google Workspace admins:** Keep a dedicated *Super Admin* account locked behind two FIDO2 hardware keys and use a separate non-admin account for daily email and browsing. Disable *"Allow users to trust the device"*, org-wide POP/IMAP, and external auto-forwarding.
- **Domain spoofing protection:** Publish **SPF**, **DKIM**, and **DMARC (`p=reject`)** on your custom domain and enable Workspace Gmail **Safety** protections (block encrypted/scripted attachments from untrusted senders, expand shortened links, and flag lookalike domains).
- *Standards reference:* CISA SCuBA Google Workspace Baseline (`GWS.COMMONCONTROLS.1.5v1`, `GWS.GMAIL.3.1–7.5`, `9.1`, `11.1`).

---

## Independence & Trademark Notice

Account Hardening Playbook is an independent open-source guide released under the [MIT License](LICENSE). It is not affiliated with, sponsored by, or endorsed by Google LLC or any other company mentioned. All third-party product and company names are trademarks of their respective owners and are used strictly for informational identification.
