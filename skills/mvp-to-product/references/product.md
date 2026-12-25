# Product

⚠ marks a high-risk item.

On top of [mvp.md](mvp.md).

## Data and deploys

| Item | Done when |
|---|---|
| Backups ⚠ | automatic backups are on, with a known retention. Uploaded files have their own copy (Supabase database backups do not include Storage) |
| Restore tested ⚠ | the person has restored a backup at least once |
| Rollback | there is a written or one-click way back from a bad deploy, database changes included |
| Development separate from production ⚠ | tests and previews cannot write to real users' data |
| Schema changes versioned | migrations in the repository match what production runs |

## Testing and dependencies

| Item | Done when |
|---|---|
| Tests on the main flows | tests exist for sign-in, the core action and payment, and they pass |
| CI | tests and type check run on each change, and the workflow is enabled |
| Input validated | the server validates what it receives before using or storing it |
| Dependencies audited | a lockfile is committed and the package manager's audit shows no known high or critical vulnerability in what ships |
| Server failures handled | database and API errors are checked and async errors are caught, so a failure is not answered as success |

## Monitoring

| Item | Done when |
|---|---|
| Error tracking | server and browser errors reach a place someone reads |
| Logs | a failed request can be traced, without personal data or secrets in the logs |
| Published app opens | the address the person gave loads its main and sign-in pages, and no code still points to an old address |
| Uptime and alerts | someone is told when the app is down |

## AI (only if the app calls a model)

| Item | Done when |
|---|---|
| Evals | a repeatable set of cases checks the model's output |
| Prompt injection | user text cannot make the model reveal hidden data or take actions, and this was tried |
| Model down or slow | there is a timeout and the person sees a clear state |
| Long input | input and history are capped before the call |
| Client cannot steer the model ⚠ | the system prompt, model and settings are fixed on the server, and hidden data is not sent to the browser |
| Cost per user ⚠ | one user cannot repeat paid calls without limit |
| Provider retention | what the model or voice provider keeps, and for how long, is known |

## Payments (only if the app charges)

| Item | Done when |
|---|---|
| Repeated events | a repeated or late webhook has no second effect, and a failed one is retried |
| Cancel and refund | the person can cancel, and access follows the payment status |

## Data protection law

Find the rules where the users are (for example LGPD in Brazil, GDPR in the European Union, state laws in the United
States) and read them on the official source, not from memory. You report what the app does; you never state that it
complies. With sensitive data or children, raise the risk and recommend legal review. If you cannot open the official source, say
so, cite no article and still check the items below against the code.

| Item | Done when |
|---|---|
| Privacy policy and terms | published, and they match what the code collects |
| Consent | asked before collection or tracking, where the rules require it |
| Delete account and data ⚠ | a person can do it or ask for it, and it removes the data, the sign-in account, what third parties hold and any subscription |
| Export | a person can get all their data, and a failure does not hand back an empty file |
| Promises are true | what screens and policy tell the user (a linked policy, permanent deletion, a cited law) exists and matches the code |
| Third parties | every service that receives personal data (compare with the SDKs and API calls in the code) is named in the policy |
| Retention | it is stated how long data is kept, voice and uploads included |
| Contact for data requests | a person can find where to ask about their data |
| Incident plan | someone knows what to do, and whom to tell, if data leaks |

## Users

| Item | Done when |
|---|---|
| Password reset and email verification | both flows work end to end |
| Email delivery | SPF, DKIM and DMARC are set for the sending domain |
| Error, empty and loading states | 404, failure and empty screens exist and say what to do |
| Accessibility | the main flow works by keyboard, fields have labels and contrast is readable |
