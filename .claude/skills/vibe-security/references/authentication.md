# Authentication & Authorization

## JWT Security

Always use `jwt.verify()` to check signatures — never rely on `jwt.decode()` alone. `decode` reads the payload without checking the signature — an attacker can forge tokens. Additionally, explicitly reject algorithms set to `"none"`, and validate issuer, audience, and expiration claims beyond just signature verification.

## Next.js Middleware Limitations

Middleware functions at the edge and shouldn't be your sole authentication layer. CVE-2025-29927 showed middleware could be bypassed via spoofed headers. Always re-verify authentication in Server Actions, Route Handlers, and data access functions.

## Server Actions Need Triple Protection

Server Actions compile to public POST endpoints callable by anyone. Every action requires:
1. **Input validation** using schemas like Zod
2. **Authentication** confirming user login status
3. **Authorization** verifying resource ownership

Server Actions compile into public POST endpoints. Anyone can call them with curl, so the assumption that only your UI calls them is dangerous.

## API Routes

The same authentication and authorization requirements apply to `app/api/` route handlers — treat them as public endpoints.

## Data Leakage Prevention

Never send complete database objects to Client Components. Use `select` to expose only necessary fields, preventing exposure of sensitive data like hashed passwords or admin flags. Mark data modules with `'server-only'` imports.

## Token Storage

Store authentication tokens in `HttpOnly + Secure + SameSite=Lax` cookies, not localStorage, since localStorage is accessible to any JavaScript on the page and XSS vulnerabilities would expose all tokens.
