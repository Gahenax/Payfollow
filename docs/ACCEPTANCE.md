# Acceptance checklist
- [x] Separate project and copied core rules. No existing production files changed by this prototype.
- [x] Core model checks: initial data, local dates, eligibility, duplicate handling, draft generation, cooldown, cancellation, editing, marking paid, status restrictions.
- [ ] Human test on Android and iOS; desktop with keyboard and screen reader; 200% zoom, contrast and focus.
- [ ] Validate with at least five non-technical participants: add invoice, find overdue customer, prepare and simulate reminder, mark paid, recover task after reload. Record elapsed time, errors, independent completion, comments (no real customer data).
- [ ] Standalone production account auth, secure backend, email provider consent, live sandbox test, scheduler and idempotency, backup and deletion.
- [ ] Each payment provider end-to-end sandbox checkout, signed notification, entitlement, refund. Do not count sandbox sales as real.
- [ ] Public commercial release, real paying customers, 5 weekly verified purchases.

## Browser QA 2026-12-23
Observed in a desktop browser: dashboard with three examples, guided reminder generation and simulated send, create QA-004, search by invoice ID, mark paid (follow-up removed), reload persistence, English language toggle and large text. Responsive CSS is implemented; physical mobile and screen-reader testing remain pending. No money or external email used.
