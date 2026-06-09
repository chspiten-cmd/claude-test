# Data Access & Input Validation

## SQL Injection Prevention

Always use parameterized queries or ORM methods. Never concatenate user input into SQL strings.

## ORM Security (Prisma)

Even when using an ORM, validation is essential. `findFirst` and similar methods are vulnerable to operator injection if unvalidated objects are passed as filter values. Validate input with Zod before passing data to Prisma, and avoid unsafe raw query methods like `$queryRawUnsafe`.

## Input Validation at Boundaries

Validate all external input using runtime schema validators like Zod. TypeScript types are compile-time only and don't exist at runtime. An attacker sending a malformed request bypasses all TypeScript checks.

## Mass Assignment Protection

Rather than spreading request bodies directly into database operations, explicitly select only permitted fields for updates. This prevents attackers from injecting unexpected fields like admin flags or credit modifications.

```typescript
// Bad
await db.user.update({ where: { id }, data: req.body });

// Good
const { name, email } = UserUpdateSchema.parse(req.body);
await db.user.update({ where: { id }, data: { name, email } });
```

The core theme: validate rigorously at system boundaries and never trust user input, regardless of what type definitions suggest.
