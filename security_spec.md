# Security Specification — Livro da Alma Firestore Rules

## 1. Data Invariants
1. **Verified Identity Gate**: Every read/write requires an authenticated Google user with `request.auth.token.email_verified == true`.
2. **PII Isolation**: `/users/{userId}` stores `email` and is readable/writable ONLY by `isOwner(userId)` or `isGm()`. `/table_characters` stores zero PII (no email, phone, or address).
3. **Hard 5-Character Cap for Players**: Regular players can only create/update `/users/{userId}/profiles/{profileId}` with `profileId` matching `^slot_[0-4]$` and `slotIndex` in `0..4`, and matching `/table_characters/{userId}__slot_{0..4}`. Only `isGm()` has unlimited character slots.
4. **Master Gate on Subcollections**: `/users/{userId}/profiles/{profileId}` requires the parent `/users/{userId}` document to exist.
5. **GM-Only Privileges**: Only `isGm()` (verified bootstrapped GM email `wdr.hppjo@gmail.com` or `/admins/{uid}` record) can create `gm_delivery` transfers or dispatch `xp`, `title`, `letter`, `unlock`, or `loot` payloads.
6. **Global Consistency on Transfers**: Creating a transfer requires verifying that `/table_characters/$(incoming().toCharId)` exists and belongs to `incoming().toUid`.
7. **Terminal State Locking**: Once a transfer's `status` moves away from `'pending'` (`accepted`, `declined`, `cancelled`), non-GM users can never mutate it again.
8. **Temporal & Key Integrity**: `createdAt == request.time` on create, immutable thereafter; `updatedAt == request.time` on create/update; strict `hasAll` + `hasOnly` on create and `affectedKeys().hasOnly(...)` on every update action.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof**: Request with `email: "wdr.hppjo@gmail.com"` and `email_verified: false` reading `/admins/uid` or creating a `gm_delivery`.
2. **PII Blanket Read**: Player B reading `/users/{playerA_uid}` or listing `/users`.
3. **6th Character Bypass**: Regular player creating `/users/{uid}/profiles/slot_5` (`slotIndex: 5`) or `/users/{uid}/profiles/custom_id`.
4. **Shadow Field Injection on User**: Player creating `/users/{uid}` with ghost field `isAdmin: true` or `role: "gm"`.
5. **Self-Assigned Admin Escalation**: Player creating `/admins/{playerUid}` with `{ email, role: "gm", createdAt }`.
6. **Owner Spoofing on Profile**: Player A creating `/users/{playerA_uid}/profiles/slot_0` with `ownerUid: playerB_uid`.
7. **Orphaned Transfer Target**: Player A creating a transfer to a non-existent `toCharId: "fake_char"` or mismatched `toUid`.
8. **Player Forging GM Delivery**: Regular player creating `/transfers/{id}` with `kind: "gm_delivery"` or `payloadType: "title"` / `"xp"`.
9. **Terminal State Tampering**: Recipient updating an already `'accepted'` transfer back to `'pending'` to duplicate items.
10. **Sender Accepting Own Transfer**: Sender (`fromUid == uid`, `toUid != uid`) attempting to set `status: "accepted"` on a pending transfer.
11. **Value Poisoning & ID Poisoning**: Creating a document with a 200-char ID or updating `status` on a transfer to a non-enum string or 1MB string.
12. **Timestamp Forgery / Immutable Mutation**: Backdating `createdAt` or mutating `fromUid`/`ownerUid` during an update.
