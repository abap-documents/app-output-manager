# app-output-manager

Monitor output jobs, retries, previews and simulated delivery receipts.

Use the browser app with sample files only. The ABAP helper controls action availability. Enforce permissions separately on the host.

Install the tagged source with abapGit in its own package. Use the paired -702 tag on older systems. Run `npm ci` and `npm test` on Node 22. Checks use synthetic data and transpiled ABAP. Target system activation remains unverified.

[Open Output Manager](https://abap-documents.github.io/app-output-manager/). Serve both web directories under their repository names on the same origin. Use node --test browser.test.mjs for state tests.

Use Queue output on an approved archive revision. Simulate a failure, retry or confirm receipt here. The apps share an IndexedDB database with Studio. Search covers metadata and small text attachments, not binary PDF content. Browser storage can be cleared or modified by the user. Retention and actor names are demonstrations. No authentication, external mail, print jobs or legally binding receipts are provided. Export files and audit JSON before clearing local data.
