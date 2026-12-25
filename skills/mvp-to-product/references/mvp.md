# MVP floor

⚠ marks a high-risk item.

What hurts even with ten users.

| Item | Done when |
|---|---|
| No secrets in the code ⚠ | no secret key in tracked files. Search key prefixes and `.env` files, printing only file names. Keys made to be public (publishable, anon, analytics ingest) are not secrets: check the kind, without printing the value, before reporting |
| No secrets in git history ⚠ | a history search for key prefixes and env or key files, printing only commits, files and variable names, finds no secret key. An old `.env` with only public keys passes |
| No secrets in the browser ⚠ | every value that reaches the client is public by design: `VITE_` and `NEXT_PUBLIC_` variables, values written into client code or build config |
| Exposed keys rotated ⚠ | the person confirms rotation of any key found |
| Database closed by default ⚠ | every table the client can reach has row rules (Supabase: RLS on, with policies), and nobody signed out can write or delete |
| One user cannot reach another's data ⚠ | you read the policies or server queries and can name what stops it, for read and for write |
| Users cannot write what only the system should ⚠ | scores, progress, balance, role and payment status cannot be changed by their owner through the database API |
| Auth checked on the server ⚠ | each endpoint and server function that reads or writes user data checks who is calling and whether they own it |
| Payments cannot be faked (if the app charges) ⚠ | the webhook signature is checked, the payment status is confirmed paid (not only the event type), and the server sets the price and the order's owner |
| AI cannot cause harm by guessing (if it answers on health, money, law or safety) ⚠ | answers come from real data, and uncertain cases go to a person |
| Spend cap on paid APIs ⚠ | a hard limit or alert exists at each provider (usually Confirm) |
| Rate limit on public or costly endpoints ⚠ | a limit exists in code or platform on sign-in, sign-up and anything that calls a paid API |
| Only needed personal data | each personal field collected is used somewhere |

## Supabase traps

Check these when the database is Supabase. Each one leaves RLS "on" and data open.

- A view runs with its owner's rights unless created with `security_invoker`.
- A `security definer` function can be called by anyone who is granted execute on it, which by default includes the
  public roles.
- `user_metadata` is editable by the user: never use it to decide access, and keep identity documents out of it.
- A policy with `using (true)` opens every row to the role it names.
- Storage buckets need their own policies; a public bucket is readable by anyone with the link.
