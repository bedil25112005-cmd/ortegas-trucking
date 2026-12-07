# Dominant Platform 1.0 — Technical Roadmap

Status: planning baseline  
Owner: Dominant Trucking LLC  
Production safety: this document is planning-only. It does not change production behavior.

## Product direction

Evolve the existing Dominant Trucking website from a public inquiry site with a private staff inbox into a confidential trucking-business acquisition workflow.

The intended product has four connected workspaces:

1. Public website — explain services, capture buyer/seller inquiries, publish approved educational material.
2. Buyer workspace — buyer profile, acquisition criteria, matched opportunities, requests for information, and deal progress.
3. Seller workspace — seller profile, company intake, confidential review, document requests, and listing approval.
4. Staff workspace — CRM, company records, opportunity management, verification, buyer/seller matching, transaction pipeline, and audit history.

The platform should not become an open directory of sensitive carrier information. Public listings should contain only seller-approved, non-identifying details. Identifying company records and documents require authenticated, role-checked access and an appropriate confidentiality process.

## Confirmed current baseline

Based on the repository and connected Vercel project inspection:

- Next.js 16.3.4, React 19.2.6, TypeScript 5.9.3.
- Tailwind CSS 4.2.1.
- Vercel project: `ortegas-trucking`, Node.js 24.x.
- Production branch: `main`.
- Current custom domains: `www.ortegastrucking.online` and apex redirect to www.
- Public pages include home, buy, sell, valuation, contact, about, guides, FAQ, due-diligence checklist, authority-age explainer, privacy, and terms.
- Public forms submit to `/api/leads`.
- The Next.js server proxy in `lib/backend-proxy.ts` forwards requests to a separate Sites-hosted backend using the server-only `DOMINANT_BACKEND_TOKEN`.
- The privacy policy and admin UI describe Cloudflare D1 storage, an authenticated staff inbox, manual follow-up, and a 90-day cleanup policy.
- The admin UI currently displays up to 500 recent inquiries and supports basic status filtering, status changes, and deletion.
- The repository does not contain the separate backend implementation or its D1 schema. Those parts remain unverified.

## Phase 0 — Audit and protect the existing service

Do not add marketplace functionality until these checks are complete.

### Backend and data audit

Obtain read-only access to the Sites-hosted backend source/configuration and inspect:

- Actual D1 schema, indexes, migrations, and foreign-key strategy.
- Lead creation validation and allowed inquiry types.
- Admin authentication, password/key storage, session creation, expiry, rotation, and revocation.
- Cookie attributes: HttpOnly, Secure, SameSite, Path, and expiry.
- Authorization checks on every admin operation, including record-specific reads and deletes.
- Rate limits, abuse controls, request-size limits, and IP handling.
- CORS/origin behavior and CSRF protection.
- Retention cleanup behavior, backup/log retention, and deletion semantics.
- Error handling, logging, monitoring, and recovery/backup procedures.

Do not retrieve, print, commit, or place secrets in issue comments or documentation.

### Production safety checks

- Confirm a known-good production deployment and rollback path.
- Run TypeScript and production build checks from the repository.
- Exercise buyer, seller, valuation, contact, and privacy inquiry flows in Preview.
- Verify that failed backend requests do not falsely show a successful receipt.
- Verify that unauthorized users cannot read or mutate admin data.
- Verify that production environment variables are configured for the correct targets without exposing their values.
- Confirm the privacy policy accurately reflects actual backend behavior before adding any new data processing.

### Brand and domain

The current domain contains the former Ortega brand while the current site and application are Dominant Trucking LLC. Keep the existing domain stable during Phase 0. Before any migration:

- Secure and verify a suitable Dominant-branded domain.
- Inventory email addresses, DNS records, certificates, and integrations.
- Update canonical URLs, metadata, sitemap, robots rules, and structured data.
- Set deliberate redirects and preserve existing inbound links.
- Test both old and new domains before changing the canonical domain.

No domain or DNS change is part of this roadmap commit.

## Phase 1 — Staff CRM foundation

Build on the existing admin experience rather than replacing it.

### Core capabilities

- Search and filter inquiries by name, contact details, inquiry type, status, state, and date.
- Pagination/cursor-based loading rather than a fixed 500-record view.
- Internal notes separated from customer-submitted details.
- Assignment to a staff member.
- Follow-up due date and reminder state.
- Activity timeline for status, assignment, note, and record changes.
- Export with explicit staff permission and a recorded audit event.
- Clear empty, loading, error, and session-expired states.

### Suggested lead lifecycle

`New → Attempted Contact → Contacted → Qualified → Matched → In Due Diligence → Offer / Negotiation → Closed Won / Closed Lost`

Keep `Disqualified` and `On Hold` as explicit terminal/paused states. Preserve existing status values during migration and map them deliberately; do not silently reinterpret old records.

### Acceptance criteria

- A staff member can find an inquiry without loading every record.
- Staff-only notes never appear in customer responses or public pages.
- Every status/assignment change records actor and timestamp.
- Expired sessions cannot perform writes.
- Existing public inquiry submission continues to work.

## Phase 2 — Buyer and seller accounts

Introduce authenticated accounts only after Phase 0 security review.

### Roles

- Visitor: public pages and public, anonymized opportunity summaries.
- Buyer: own profile, saved opportunities, own requests, and explicitly shared documents.
- Seller: own company intake, review status, and explicitly shared documents.
- Staff: assigned operational access.
- Administrator: user/role management, configuration, and audited privileged actions.

Enforce authorization on the server for every resource. Hiding a button in the UI is not access control.

### Buyer profile

- Acquisition geography and preferred states.
- Operation/equipment types.
- Fleet-size range and authority-age preferences.
- Budget range and funding readiness.
- Experience and acquisition timeline.
- Insurance/operational constraints.

### Seller profile

- Legal entity and state of formation.
- Authorized contact and ownership attestation.
- Operating profile and equipment summary.
- Authority/registration information for review (not represented as independently verified until checked).
- Seller expectations and preferred timeline.
- Consent and confidentiality workflow.

Collect only what is needed at each stage. Do not request SSNs, bank credentials, payment-card data, or other highly sensitive information in ordinary intake forms.

## Phase 3 — Company records and opportunity inventory

Separate the legal company record from its marketplace listing.

### Proposed entities

- `users`: account identity and authentication linkage.
- `memberships`: user-to-organization relationship and role.
- `organizations`: buyer/seller business profile.
- `leads`: existing public inquiry records.
- `buyer_profiles`: structured acquisition criteria.
- `seller_profiles`: structured seller intake.
- `companies`: confidential legal/business record.
- `company_verifications`: evidence, reviewer, outcome, and timestamp for each check.
- `listings`: seller-approved opportunity record, separate from company identity.
- `listing_fields`: approved public/qualified-buyer attributes.
- `documents`: private object metadata, owner, classification, and access policy.
- `nda_records`: confidentiality agreement status and evidence.
- `access_grants`: buyer-specific permission to view restricted listing information.
- `transactions`: buyer, seller, company/listing, stage, target dates, and outcome.
- `transaction_events`: immutable activity history.
- `tasks`: assigned follow-ups and due dates.
- `audit_events`: privileged and security-relevant actions.

This is a logical model, not a migration script. Confirm the existing schema and database capabilities before selecting physical table names or running migrations.

### Listing visibility

- Draft: seller and authorized staff only.
- Under review: seller and assigned staff.
- Approved public summary: anonymized fields approved by seller.
- Qualified access: additional information only after staff approval and any required NDA.
- Under offer / under contract: restricted visibility.
- Sold / withdrawn: removed from active discovery; retained only under the applicable records policy.

Never expose legal entity names, DOT/MC identifiers, addresses, financials, insurance records, or uploaded files in public listing APIs unless specifically reviewed and approved for disclosure.

## Phase 4 — Confidential document exchange and verification

Do not store sensitive uploads in the Next.js repository or public assets.

Before implementing uploads, choose private object storage and define:

- File-type and size allowlists.
- Malware scanning/quarantine.
- Private buckets and short-lived signed download URLs.
- Per-file authorization checks.
- Encryption and key management.
- Access logging and revocation.
- Retention/deletion rules, including backups.
- Clear document categories and verification states.

Verification should record who checked a fact, what evidence was reviewed, when it was checked, and whether it is current. A user-submitted value must never be displayed as independently verified.

## Phase 5 — Transaction pipeline

Provide a controlled workflow for staff and explicitly authorized counterparties:

1. Initial qualification.
2. Opportunity match.
3. Confidentiality and access approval.
4. Information review.
5. Independent due diligence.
6. Offer and negotiation.
7. Closing preparation.
8. Completed, withdrawn, or lost.

The platform should track tasks, dates, documents, decisions, and communication history. It should not imply that USDOT identity numbers are standalone assets or that operating authority, insurance, broker approvals, or platform access automatically transfer. Transaction workflows must be reviewed against applicable FMCSA and state requirements.

## Phase 6 — Notifications and analytics

Add notifications only after consent, deliverability, and privacy requirements are defined.

- Staff alerts for new inquiries and overdue follow-ups.
- Buyer/seller notifications for explicit workflow events.
- Email/SMS preference and opt-out controls.
- Delivery logs and retry handling.
- Funnel reporting: inquiry → qualified → matched → due diligence → closed.
- Operational reporting by source, state, inquiry type, and stage.

Do not introduce marketing automation or tracking pixels without a separate privacy/consent review.

## Recommended technical approach

- Keep Next.js and Vercel as the web application and server-side API layer initially.
- Keep the current backend only if Phase 0 confirms it can support the required relational queries, transactions, authorization, and operational needs.
- Evaluate a relational database migration if D1 constraints or the current backend make multi-entity workflows difficult. Decide based on actual schema, volume, transaction semantics, backup, and operational requirements—not preference alone.
- Use a dedicated identity provider or a rigorously reviewed authentication implementation; do not extend the current shared staff-key pattern into customer accounts without redesign.
- Use private object storage for documents.
- Use server-side authorization and audit events as mandatory platform primitives.
- Keep production changes behind reviewed pull requests and Vercel Preview deployments.

## Non-goals for the first release

- Publicly exposing a full carrier/company directory.
- Automated valuation or guaranteed sale-price estimates.
- Automated claims that a carrier is safe, insured, compliant, or transferable.
- Handling deposits, escrow, payments, or legal signatures.
- Automatically transferring operating authority, broker approvals, insurance, or freight-platform access.
- Collecting highly sensitive identity or banking information without a separately approved compliance and security design.

## Delivery gates

A phase is not complete until:

1. TypeScript and production build pass.
2. Relevant automated tests pass.
3. Manual Preview tests cover success, failure, unauthorized, and mobile states.
4. Existing public inquiry flows still work.
5. Privacy/terms copy matches actual behavior.
6. Security-sensitive changes receive explicit review.
7. Production deployment and rollback are verified.

## Immediate next action

Complete Phase 0 by obtaining the separate backend source/configuration through its owner or connected project, then document the real schema and security behavior. Do not build buyer accounts, document uploads, or public listings until this audit is complete.
