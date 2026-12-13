# CareRoute India

Medical travel website with treatment guides, cost comparison, safety contacts, patient profiles, journey tracking and moderated reviews.

## Build

Run `python3 build.py` from the repository root. It packages the assets in `public/` with `worker.mjs` into `dist/server/index.js`. The checked-in build and Sites manifest correspond to the existing deployment. The optional FAQ model trainer uses scikit-learn.

## Hosting

The full application requires a Worker runtime, a D1 database bound as `DB`, ordered migrations in `drizzle/`, and trusted Sites sign-in. Configure `COORDINATOR` as a server-side secret for admin access. Never expose the Worker directly to untrusted identity headers. GitHub Pages alone cannot run the backend.

Keep patient data, live databases, credentials and environment values out of Git. Publishing code here does not update the live site.
