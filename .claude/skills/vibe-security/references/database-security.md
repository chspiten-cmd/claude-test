# Database Access Control

## Supabase (RLS)

Enable Row-Level Security on all tables — it's disabled by default. A table without RLS is fully readable and writable by anyone with the anon key (which is public).

Avoid overly permissive policies. Never use conditions like `USING (true)` that grant access to all rows. Instead, scope access to row ownership:
```sql
USING ((SELECT auth.uid()) = user_id)
```

Always pair UPDATE and INSERT policies with `WITH CHECK` clauses to prevent users from reassigning ownership or impersonating others.

Sensitive fields (admin flags, credits, subscription tiers) should either live in a private schema accessed through secured functions, or use column-level grants restricting which fields users can modify.

Don't overlook junction tables, audit logs, and storage buckets — each needs its own policies.

## Firebase

Avoid default rules allowing world-readable/writable access or blanket authenticated access. Validate ownership explicitly.

Use field-level restrictions on updates to prevent tampering with sensitive attributes. Restrict modifiable fields on UPDATE to prevent users from self-promoting to admin status.

Remember that subcollections aren't inherited from parent rules — each needs explicit protection.

Validate data types, sizes, and timestamps server-side. Use custom claims for role checks instead of reading user documents.

## Convex

Authenticate every public function and verify resource ownership. Reserve `internalQuery`, `internalMutation`, and `internalAction` for backend-only logic.
