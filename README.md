# PayFollow — accessible prototype v0.4.0
Independent local-first UX prototype, separate from existing v0.3.1 private beta. No backend, external email, payments, or cross-device sync in this demo. Uses fictional seeded data and browser localStorage. Do not enter real customer data.

## Run
Open dist/index.html with a normal browser (JavaScript required). No dependency installation. Browser file:// storage access differs by browser. Hosted static deployment is recommended for testing; records remain specific to the browser/origin. Node.js is only required by developers to rebuild or test; use Node 22+.

## Development
- src/core.js: existing tested business rules, copied without modifying old project.
- src/model.js: local prototype state transitions.
- src/app.js, index.html, style.css: accessible bilingual UI.
- build.cjs: packages all assets into one HTML.
- tests/model.cjs: deterministic tests.
- docs/ACCEPTANCE.md: independent release and QA criteria.

Run: node build.cjs && node tests/model.cjs && node --check src/app.js
Do not commit secrets or real invoice data. Add a changelog entry for each release and run test suite before merge. The GitHub CI definition is included but has not been run on GitHub.

## Production gate
Replace local storage with tenant-isolated authenticated service; verify scheduled email, real provider sandbox payment, entitlement activation, recoup/revoke and production data protection. No budget for additional paid services. This demo is not a commercial release and does not count toward weekly sales.
