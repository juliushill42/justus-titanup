# Integration Baseline

Baseline captured before changing application behavior.

## Source repositories

| Source | Role | Preservation |
|---|---|---|
| `juliushill42/justus-titanup` | Primary JustUs .com application | Keep `main` unchanged during integration |
| `juliushill42/TITANLAWYER` | Legal workflow and document-generation source | Keep source repository unchanged |
| `juliushill42/justus-ai.org` | Separate .org website | Out of scope; do not merge |

## Confirmed findings in JustUs

- Root build script invokes `npm install --legacy-peer-deps` inside `frontend`, rather than using a committed lockfile for a reproducible install.
- Frontend auth stores a token in localStorage and, when API authentication fails, creates the literal `local_session` token and grants access.
- Frontend chat catches API failures and returns hardcoded offline keyword responses. These must be visibly labeled as static offline reference guidance, not AI output.
- Backend stores users, sessions, and timeline events in process memory; data is lost on restart and cannot safely support multiple workers.
- Backend password hashing is unsalted SHA-256.
- Backend CORS allows every origin while also enabling credentials.
- Backend legal templates are static templates and must not be represented as jurisdiction-validated legal research.
- Witness WebSocket connections are grouped by caller-supplied session ID without demonstrated authentication or authorization.
- Evidence and case workflows require verification against their actual API implementation before being treated as production features.

## Confirmed findings in TITANLAWYER

- `app/[locale]/page.tsx` dynamically imports `@/components/JustUs`.
- The repository's `deploy_v3.ps1` expects a separate local folder layout and source files such as `JustUs_v3.jsx`, `CrisisMode.jsx`, `LegalBriefEngine.jsx`, `EvidenceVault.jsx`, and `main_v2.py` in the script's working directory.
- Those expected files were not found at the repository-root paths checked during baseline inspection. They must be located in the actual committed tree before porting; the deployment script's success banner is not proof that all modules were copied.
- The deployment script creates placeholder cloud-provider configuration values. Those must never be committed as working credentials or treated as configured AI infrastructure.

## Known CI / deployment baseline

- Previous JustUs .com security workflow failed Semgrep with findings involving wildcard CORS, Jinja template construction, Nginx upgrade/header handling, and mutable GitHub Action references. Secret scanning passed in that run.
- Previous TITANLAWYER hardening workflow was reported failed, but exact job logs were unavailable at baseline. Do not invent its findings.
- Existing Vercel deployment/domain misassignment for .com and .org was identified separately. This integration branch does not alter either project's domains or deployments.

## Verification status

This file records source-level findings, not a claim that the combined application is already implemented or production-ready. Each issue must be closed by code and a passing test before the corresponding feature is called operational.
