# Cell Science Events Hub

Password-protected static site: Overview (calendar + cross-event directory) and one tab per event.

- Edit content in `data/events.json` (agenda, guests/presentations, documents, lessons).
- Preview locally: `node build.mjs --plain` then open `build/index.html` (unencrypted; don't publish).
- Publish: `EVENTS_PASSWORD='<12+ char passphrase>' node build.mjs` -> encrypted `docs/index.html` (StatiCrypt, AES in-browser).
- Keep the password out of the repo. Only names, affiliations, links, titles/abstracts belong in the data file.
- Documents: `embedUrl` is the read-only embed (e.g. Google `/preview`), `editUrl` opens the original.
