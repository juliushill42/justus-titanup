# Unified JustUs Legal Platform

## Product boundary

This branch integrates capabilities from:

- `juliushill42/justus-titanup`: JustUs AI product shell, crisis response, police accountability, witness coordination, and current API integration.
- `juliushill42/TITANLAWYER`: legal brief workflows, jurisdiction-aware case preparation, and legal document tooling.

The source repositories remain independent. `justus-ai.org` remains a separate website and is not part of this integration.

## Target application

The production application remains the JustUs AI .com product in this repository. The integration is developed on `integration/justus-legal-platform` and must not change production domains, Vercel project settings, or deployment aliases until reviewed and explicitly promoted.

## Unified modules

1. **Crisis response** — SOS entry point, rights guidance, safety-oriented workflows, offline reference content.
2. **Legal research and drafting** — matter intake, jurisdiction selection, authority retrieval, citation validation, draft generation, revision history, export.
3. **Evidence vault** — client-side hashing, encrypted upload/storage, server-verified hashes, signed event records, exportable chain-of-custody manifest.
4. **Police accountability** — incident chronology, witness records, public-records request preparation, source-linked reference material.
5. **Witness coordination** — invitation and consent flow, scoped access, event synchronization, revocation, audit history.
6. **Case workspace** — one matter record linking facts, evidence, authorities, drafts, deadlines, and participants.

## Shared service boundaries

- Identity: server-validated sessions, password hashing using a modern password KDF, session rotation/revocation, rate limits, and authorization checks on every matter resource.
- Case data: persistent relational storage with tenant/matter ownership constraints and migrations.
- Evidence: original-byte preservation, SHA-256 computed independently by client and server, immutable append-only event history, signed timestamps, and verifiable exports. A browser hash alone is not proof of custody.
- Legal knowledge: jurisdiction and effective-date metadata, primary-source URLs, pinpoint citations, retrieval timestamps, and source validation. No fabricated authorities.
- AI: provider adapter with explicit configuration, structured outputs, source references, and clear unavailable/error states. No random canned response presented as AI.
- Audit: structured security events without logging passwords, session tokens, or unnecessary sensitive case content.

## Non-negotiable safety and correctness rules

- No anonymous or local-storage-only authentication fallback.
- No hardcoded legal answer presented as researched advice.
- No fabricated citations, cases, statutes, deadlines, or jurisdiction assumptions.
- No evidence integrity claim based solely on browser-generated metadata.
- No cross-user or cross-case data access.
- No live production deployment from this integration branch.
- Do not merge or modify the separate .org website.

## Integration sequence

1. Establish reproducible frontend and backend builds from committed source.
2. Inventory and port the actual TITANLAWYER modules; do not rely on deployment scripts that expect uncommitted local files.
3. Define versioned API contracts and implement backend endpoints before wiring UI modules.
4. Replace demo authentication and canned-response fallbacks.
5. Implement persistent cases, evidence records, and append-only custody events.
6. Add legal-source retrieval and citation verification before enabling AI drafting.
7. Add unit, integration, authorization, evidence-integrity, and end-to-end tests.
8. Run dependency, secret, SAST, and deployment checks.
9. Open a reviewable pull request. Production promotion remains a separate approval.

## Acceptance gates

- Clean install and production build succeed from a clean checkout.
- Backend starts from documented environment configuration and passes health/readiness checks.
- Every UI feature is backed by a real API contract or explicitly marked unavailable; no simulated success.
- Authentication and object-level authorization tests prove isolation between users and matters.
- Evidence export can be independently verified against server-held hashes and signed event history.
- Every legal citation resolves to an authoritative source and matches the stated jurisdiction and effective date.
- CI security checks pass without blocking findings.
- No production domain, environment variable, or deployment target is changed by this branch.
