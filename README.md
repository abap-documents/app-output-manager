# app-output-manager

> **Moved.** The Output Manager is part of [app-document-archive](https://github.com/abap-documents/app-document-archive) from its 0.2: the page is served at <https://abap-documents.github.io/app-document-archive/output-manager/>, and `zabapdoc_cl_adoc_out_ui` is installed with that repository. This repository stays for the tag v0.1.0 and redirects its page. Remove this package before installing app-document-archive 0.2, so that the class belongs to one package only.

Monitor output jobs, retries, previews and simulated delivery receipts.

Use the browser app with sample files only. The ABAP helper controls action availability. Enforce permissions separately on the host.

Install the tagged source with abapGit in its own package. Use the paired -702 tag on older systems. Run `npm ci` and `npm test` on Node 22. Checks use synthetic data and transpiled ABAP. Target system activation remains unverified.

[Open Output Manager](https://abap-documents.github.io/app-document-archive/output-manager/). The page in this repository only redirects there. `web/editor.mjs` and `web/vault.mjs` are the state of v0.1.0, no page loads them; changes belong in app-document-archive. `node --test browser.test.mjs` checks the redirect and the state table.

Use Queue output on an approved archive revision. Simulate a failure, retry or confirm receipt here. The apps share an IndexedDB database with Studio. Search covers metadata and small text attachments, not binary PDF content. Browser storage can be cleared or modified by the user. Retention and actor names are demonstrations. No authentication, external mail, print jobs or legally binding receipts are provided. Export files and audit JSON before clearing local data.
