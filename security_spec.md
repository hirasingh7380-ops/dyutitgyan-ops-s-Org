# Dyudit Gyan Academy — Security Specification

## 1. Data Invariants
1. User PII (`email`, `phone`) is stored strictly under `/users/{userId}/private/info` and readable only by `owner` or `isAdmin()`.
2. Public `/users/{userId}` stores only `uid`, `displayName`, `photoURL`, and `updatedAt` (no email/phone).
3. Admin privileges are verified only via `exists(/databases/$(database)/documents/admins/$(request.auth.uid))` or verified runtime owner email (`request.auth.token.email == 'hirasingh7380@gmail.com' && request.auth.token.email_verified == true`).
4. Courses and Lessons are publicly readable so visitors can browse the catalog, and writable strictly by verified Admins.
5. Enrollments belong strictly to `request.auth.uid`, reference an existing course document, and enforce `completedLessonIds` size `<= 50`. List queries enforce `resource.data.userId == request.auth.uid` (or `isAdmin()`).
6. Donations belong strictly to `request.auth.uid` with positive numeric `amountInr` (`10 <= amountInr <= 1000000`). List queries enforce `resource.data.userId == request.auth.uid` (or `isAdmin()`).
7. Course reviews must reference an existing course, match `request.auth.uid`, and constrain `rating` between `1` and `5`.
8. All `create` and `update` operations validate exact server timestamps (`request.time`), strict key allowlists (`hasAll`/`hasOnly` on create, `affectedKeys().hasOnly(...)` on update), and string/array size limits.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/courses/fake_1`.
2. Non-admin verified user creating a course with `priceInr: 0`.
3. Non-admin user creating `/admins/{uid}` to escalate privileges.
4. User reading another user's `/users/{otherUid}/private/info` PII document.
5. Shadow field injection on `/users/{uid}` (`{ uid, displayName, updatedAt, role: 'admin' }`).
6. Email spoofing (`email: 'hirasingh7380@gmail.com'`, `email_verified: false`).
7. Creating an enrollment with `userId` set to another user's UID.
8. Listing `/enrollments` without filtering by `userId == request.auth.uid`.
9. Injecting a 2KB invalid-character string as document ID (`courseId`).
10. Submitting a donation with `amountInr: -500` or `status: 'completed'` directly on creation if disallowed.
11. Submitting a review with `rating: 99` or comment exceeding 500 chars.
12. Mutating immutable `createdAt` or `userId` on update of an enrollment or review.
