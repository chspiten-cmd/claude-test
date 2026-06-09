# vibe-security Audit Framework

The `vibe-security` skill provides systematic code audits targeting vulnerabilities introduced by rapid AI-assisted development ("vibe coding"). It operates on a core principle: **never trust client-side data for security decisions**.

## Key Audit Areas

The framework examines nine dimensions:

1. **Secrets & Environment Variables** — Detects hardcoded credentials and client-exposed keys (via `NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_` prefixes)

2. **Database Access Control** — Reviews Supabase RLS, Firebase rules, and Convex guards (identified as the top vulnerability source in vibe-coded apps)

3. **Authentication & Authorization** — Validates JWT handling, middleware protection, and session integrity

4. **Rate Limiting** — Ensures auth endpoints and expensive operations resist abuse

5. **Payment Security** — Catches client-side price manipulation and missing webhook verification

6. **Mobile Security** — Checks token storage and API key proxying

7. **AI/LLM Integration** — Audits for exposed API keys, usage caps, and prompt injection

8. **Deployment Configuration** — Verifies production hardening and environment separation

9. **Data Access & Input Validation** — Tests for injection and ORM misuse

## Reporting Convention

Findings are ranked **Critical** → **High** → **Medium** → **Low**, with each issue showing file location, vulnerability name, concrete attack impact, and before/after code fixes.

The skill applies both reactively (when reviewing code) and proactively (when generating security-sensitive code).
