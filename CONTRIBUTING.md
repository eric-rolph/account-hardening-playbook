# Contributing

Contributions that keep the checklist accurate and practical are welcome.

## High-value updates

- **Carrier lock procedures:** Mobile carrier apps rename menus frequently. Pull requests updating AT&T, Verizon, T-Mobile, Google Fi, MVNO, or international carrier steps are always appreciated—please note the month/year you verified the flow.
- **Google Account & Android settings changes:** If Google renames a menu (such as *Find My Device* → *Find Hub*) or changes Advanced Protection behavior, update both `index.html` and `PLAYBOOK.md` so the web app and Markdown guide stay in sync.
- **Accessibility & print layout fixes:** Keyboard navigation, screen-reader labels, contrast, and single-page print fidelity for the Offline Paper Recovery Sheet.

## Guardrails for pull requests

1. **Zero external dependencies in `index.html`:** Do not add CDN scripts, external stylesheets, remote web fonts, tracking snippets, or third-party assets. The page must continue passing its `default-src 'none'` CSP with zero network calls beyond the document itself.
2. **Escape all dynamic user data:** Any note or imported JSON value rendered into HTML must pass through `escapeHtml()` and `sanitizeState()`.
3. **Keep trademark usage clean and informational:** Reference company and product names in plain text only. Do not add third-party logos, brand icons, or trade dress, and do not imply official affiliation or endorsement.
4. **Original writing:** Write instructions in clear, original prose rather than copying documentation verbatim from third-party sites.
5. **Keep `index.html` and `PLAYBOOK.md` aligned:** If you change a hardening step, update both files in the same pull request.
