# Security Specification — ARI SENSEI Portfolio & CMS

## 1. Data Invariants
1. **Admin Authority Invariant**: Only a verified administrator (`request.auth.token.email == 'ariansyahimran@gmail.com' && request.auth.token.email_verified == true` or a user registered in `/admins/{uid}`) may create, update, or delete `/site_config/{configId}`, `/articles/{articleId}`, `/portfolio/{portfolioId}`, or `/vault_items/{itemId}`.
2. **Private Vault Isolation**: All reads (`get`, `list`) and writes (`create`, `update`, `delete`) on `/vault_items/{itemId}` are strictly restricted to verified administrators (`isAdmin()`). Unauthenticated and non-admin users receive `PERMISSION_DENIED`.
3. **Public vs. Draft Content Isolation**: Unauthenticated visitors may only read or list `/articles/{articleId}` and `/portfolio/{portfolioId}` where `resource.data.published == true`. Draft documents (`published == false`) are strictly isolated to verified administrators.
4. **Strict Schema & Key Whitelisting**: Every write to `/site_config/{configId}`, `/articles/{articleId}`, `/portfolio/{portfolioId}`, and `/vault_items/{itemId}` must pass a standalone `isValid*()` blueprint helper enforcing required keys (`hasAll`), allowed keys (`hasOnly`), type safety, string length boundaries, and `authorUid == request.auth.uid`.
5. **Temporal & Identity Integrity**: All timestamps (`createdAt`, `updatedAt`) must equal `request.time`, and immutable fields (`createdAt`, `authorUid`) cannot be mutated on update.

## 2. The "Dirty Dozen" Payloads
1. **Unverified Admin Email Spoof**: `{ "email": "ariansyahimran@gmail.com", "email_verified": false }` attempting to write `/site_config/main` -> `PERMISSION_DENIED`.
2. **Non-Admin Authenticated Write**: `{ "uid": "attacker_1", "email": "hacker@gmail.com", "email_verified": true }` attempting to create `/articles/art-1` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Article**: Valid admin payload plus `{ "isSuperAdmin": true }` on `/articles/art-1` -> `PERMISSION_DENIED` (`hasOnly` violation).
4. **Author UID Spoofing on Article**: Admin payload where `authorUid: "someone_else_uid"` != `request.auth.uid` -> `PERMISSION_DENIED`.
5. **Title Boundary Overflow**: Article payload with `title` length > 240 chars -> `PERMISSION_DENIED`.
6. **Public Draft Scraping**: Unauthenticated user reading `/articles/draft-1` where `published == false` -> `PERMISSION_DENIED`.
7. **Client Timestamp Forgery**: Article create payload where `createdAt` is a client string or past timestamp != `request.time` -> `PERMISSION_DENIED`.
8. **Immutable Field Mutation on Update**: Updating `/articles/art-1` with a modified `createdAt` or `authorUid` -> `PERMISSION_DENIED`.
9. **Path ID Poisoning**: Creating `/articles/invalid$id!with*spaces` -> `PERMISSION_DENIED` (`isValidId` regex failure).
10. **Self-Assigned Admin Escalation**: Regular user creating `/admins/attacker_1` with `{ "uid": "attacker_1", "role": "admin" }` -> `PERMISSION_DENIED`.
11. **Menu Items Unbounded Array Attack**: Updating `/site_config/main` with `menuItems` array > 20 items -> `PERMISSION_DENIED`.
12. **Blanket Unfiltered List Query on Admin Collection**: Unauthenticated or non-admin user listing `/admins` -> `PERMISSION_DENIED`.
