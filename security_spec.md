# Security Specification - Medea City Management System

## Data Invariants
1. A report must have a valid `citizenUid` matching the creator's UID.
2. A report's `serialNumber` must be unique and generated via the system's counter.
3. Reports cannot have their `citizenUid` or `createdAt` changed after creation.
4. Only specific roles can advance a report through status transitions (e.g., only Maintenance can set status to 'Repairing').
5. Users cannot change their own roles in their user profile.
6. Admin access is strictly controlled by email whitelist or explicit 'Admin' role in the database.

## The Dirty Dozen Payloads (Target: Access Denied)
1. **Identity Spoofing**: Creating a report with a different `citizenUid`.
2. **Role Escalation**: Updating user profile to set `role: 'Admin'`.
3. **Draft Bypass**: Setting a report status to 'Verified' upon creation.
4. **Shadow Update**: Adding a field `isVerified: true` to a report.
5. **Path Poisoning**: Using a 1KB string as a report ID.
6. **Relational Break**: Creating a maintenance task for a non-existent report.
7. **PII Leak**: A non-admin/non-owner attempting to read private user fields.
8. **Temporal Attack**: Sending a report with a `createdAt` in the future or past (not `request.time`).
9. **Duplicate Exploit**: Attempting to reuse a `serialNumber` without going through the central counter.
10. **State Shortcut**: Setting a report from 'New' directly to 'Verified' without 'Inspected' first.
11. **Resource Exhaustion**: Sending a note that is 1MB in size.
12. **Unauthorized Deletion**: A non-admin attempting to delete a report they didn't create.

## Security Rules Deployment Strategy
1. Define strict `isValid[Entity]` helpers.
2. Enforce `affectedKeys().hasOnly()` on all updates.
3. Use `request.time` for all timestamps.
4. Implement relational checks using `get()` where necessary.
