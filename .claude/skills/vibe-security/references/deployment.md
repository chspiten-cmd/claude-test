# Deployment Security

## Configuration Essentials

Disable debug mode and source maps in production, as they expose stack traces, environment variables, and source code. Verify the `.git` directory is inaccessible — if it's publicly exposed, your entire source code and commit history (including any secrets ever committed) are exposed.

## Environment Management

Maintain separate configurations across Production, Preview, and Development environments. Preview deployments should never access production credentials or payment systems, since these are frequently accessible to anyone with the URL.

## Security Headers

Implement protective headers including:
- `Content-Security-Policy`
- `Strict-Transport-Security`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`

Start with restrictive policies and loosen them as needed, rather than the reverse approach.

## Pre-Deployment Verification

Before shipping:
- Scan for secrets using tools like `gitleaks`
- Ensure `.env` files are gitignored
- Disable verbose logging
- Verify error pages don't leak technical details
- Configure CORS properly

## CORS Best Practices

Never use wildcard origins on authenticated endpoints. Whitelist only your own domains and avoid pairing credentials with wildcards.

```typescript
// Bad
app.use(cors({ origin: '*', credentials: true }));

// Good
app.use(cors({ origin: ['https://yourdomain.com'], credentials: true }));
```
