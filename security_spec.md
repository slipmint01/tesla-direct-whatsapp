# Security Specification — Tesla Direct WhatsApp Admin

## 1. Data Invariants
1. `/settings/whatsapp` is the single public showroom routing document. Anyone may `get` `/settings/whatsapp` so storefront visitors can message the current WhatsApp number, while `list`, `create`, `update`, and `delete` on `/settings/*` are strictly forbidden to non-admins.
2. Only a verified admin (`request.auth != null && request.auth.token.email_verified == true` and matching bootstrapped admin email `slipmint1@gmail.com` or existing `/admins/{uid}`) can `create` or `update` `/settings/whatsapp`.
3. `whatsappDigits` must be a digits-only international number (`^[1-9][0-9]{6,15}$`), preventing malformed or injected URLs inside `https://wa.me/...`.
4. `modelGuides` must contain exactly the five model keys (`model-3`, `model-y`, `model-s`, `model-x`, `cybertruck`), each bounded to `4..240` characters.
5. `updatedAt` must equal `request.time` (server timestamp) and `updatedBy` must equal `request.auth.token.email`.
6. No shadow fields or arbitrary extra keys are permitted (`keys().hasOnly(...)`).

## 2. Dirty Dozen Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated `update` on `/settings/whatsapp` changing `whatsappDigits`.
2. Signed-in non-admin user attempting `update` on `/settings/whatsapp`.
3. Admin email with `email_verified: false` attempting `update` on `/settings/whatsapp` (Email Spoofing).
4. Admin sending `whatsappDigits: "14158904210?text=phish"` (URL Injection / Pattern violation).
5. Admin sending `whatsappDigits: "123"` (Below minLength 7).
6. Admin sending extra shadow field `{ isVerified: true }` in `/settings/whatsapp` (Shadow Update).
7. Admin attempting to write to `/settings/arbitrary-id` instead of `whatsapp`.
8. Admin omitting required `modelGuides['cybertruck']` key.
9. Admin sending client-spoofed `updatedAt` timestamp instead of `request.time`.
10. Admin sending `updatedBy` matching another user's email.
11. Unauthenticated `list` query on `/settings` collection.
12. Any client attempting `create` or `update` on `/admins/{uid}` (Self-Assigned Role Escalation).
