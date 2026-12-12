# Security Specification — LATHA INSTITUTE OF NAVODAYA & SAINIK (LIONS)

## 1. Data Invariants & Access Architecture

1. **Zero-Trust Default Deny**: Every unmatched path under `/databases/{database}/documents` is explicitly denied for both `read` and `write`.
2. **PII Isolation on `/enquiries/{enquiryId}`**:
   - Admission enquiries contain parent phone numbers and student names (PII).
   - **Public Create Only**: Unauthenticated visitors may ONLY `create` a valid enquiry with `status == 'new'`, valid 10-digit Indian mobile number (`^[6-9][0-9]{9}$`), strict bounded field lengths, server timestamps (`request.time`), and NO shadow or admin fields (`adminNotes` forbidden on create).
   - **Admin-Only Read / List / Update / Delete**: No visitor or non-admin signed-in user can ever `get`, `list`, `update`, or `delete` any enquiry. Only verified administrators (`isAdmin()`) may access or manage enquiries.
3. **Immutable Enquiry Core Fields**: Once submitted, `parentName`, `studentName`, `contactNumber`, `interestedCourse`, `currentClass`, `message`, and `createdAt` can NEVER be altered—even during admin updates. Admins may only update `status`, `adminNotes`, and `updatedAt` (`request.time`).
4. **Admin Privilege Protection (`/admins/{adminUid}`)**:
   - Primary bootstrapped admin requires BOTH exact email match (`abhishekgutte99@gmail.com`) AND `request.auth.token.email_verified == true`.
   - Additional admins in `/admins/{adminUid}` require `request.auth.token.email_verified == true` and an existing document created by an existing admin.
   - Non-admins can NEVER create, escalate, modify, or list `/admins` documents. A signed-in verified user may only `get` their own `/admins/{uid}` document to determine access status.
5. **Path Variable Hardening**: All single-document operations (`get`, `create`, `update`, `delete`) validate document IDs with `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars).

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return `PERMISSION_DENIED`)

1. **Unauthenticated Enquiry Read (`get`)**: Public visitor attempts `getDoc(doc(db, 'enquiries', 'enq-001'))`.
2. **Unauthenticated Enquiry List Scraping (`list`)**: Public visitor attempts `getDocs(collection(db, 'enquiries'))`.
3. **Non-Admin Authenticated Enquiry Read**: Random Google user (`other@gmail.com`, verified) attempts `getDocs(collection(db, 'enquiries'))`.
4. **Email Spoofing Attack**: User with `email == 'abhishekgutte99@gmail.com'` but `email_verified == false` attempts to read `/enquiries`.
5. **Shadow Field Injection on Create**: Visitor submits an enquiry containing an extra ghost field `{ isVerified: true }` or `{ adminNotes: 'injected' }`.
6. **Status Shortcutting on Create**: Visitor submits an enquiry with `{ status: 'enrolled' }` instead of `'new'`.
7. **Invalid Mobile Pattern on Create**: Visitor submits `{ contactNumber: '1234567890' }` or `'not-a-phone'`.
8. **Client-Forged Timestamp on Create**: Visitor submits `{ createdAt: new Date('2020-01-01') }` instead of `serverTimestamp()`.
9. **Resource Exhaustion / Giant Payload**: Visitor submits a `message` of 5,000 characters (exceeding `maxLength: 500`) or an ID exceeding 128 chars.
10. **Self-Promotion to Admin**: Non-admin signed-in user attempts `setDoc(doc(db, 'admins', myUid), { role: 'admin', ... })`.
11. **Admin Tampering With Immutable Enquiry Fields**: Admin attempts to modify `studentName` or `createdAt` during an `updateDoc` on `/enquiries/{id}`.
12. **Value Poisoning on Allowed Update Key**: Admin attempts to update `status` to `'hacked_status'` or `adminNotes` to a boolean `true` or a 2,000-char string.
