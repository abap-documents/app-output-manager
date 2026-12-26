import assert from 'node:assert/strict';
import {transition} from './web/vault.mjs';
assert.equal(transition('draft','approve'),'approved');
assert.equal(transition('failed','retry'),'queued');
assert.equal(transition('queued','dispatch'),'sent');
assert.throws(()=>transition('cancelled','retry'));
assert.throws(()=>transition('draft','issue'));

// The page only redirects: refresh, canonical address and link lead to the same place, the one the README names.
import {readFileSync} from 'node:fs';
const path='/app-document-archive/output-manager/',html=readFileSync(new URL('web/index.html',import.meta.url),'utf8');
assert.equal(html.match(/http-equiv="refresh" content="\d+; url=([^"]+)"/)[1],path);
assert.equal(html.match(/rel="canonical" href="([^"]+)"/)[1],'https://abap-documents.github.io'+path);
assert.equal(html.match(/<a href="([^"]+)"/)[1],path);
assert.ok(readFileSync(new URL('README.md',import.meta.url),'utf8').includes('https://abap-documents.github.io'+path));
