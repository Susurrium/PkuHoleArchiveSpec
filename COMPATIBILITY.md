# Compatibility policy

## Stable boundary

The stable boundary is the Archive Contract, not a Toolkit or Studio runtime.
Applications may implement collection, persistence, and UI independently.

## Versioning

- `schemaVersion` is the breaking-format major version and remains `2` for all
  compatible v2 revisions.
- `specVersion` identifies the precise contract revision. Readers must accept
  v2 archives without it because v2.0 writers did not emit it.
- Existing field meanings never change within v2.
- New manifest and item fields must be optional.
- A new major version is required for a different record model, different ID
  semantics, or a non-compatible ZIP layout.

## Extensions

- Extensions use reverse-DNS names and a positive integer version.
- `manifest.extensions` declares extensions present in the archive.
- `manifest.requiredExtensions` lists extensions that must be understood to
  interpret the archive safely.
- Readers ignore unknown optional extensions and reject unknown required ones.
- v2 readers must not emit new ZIP roots until the root has been reserved by a
  prior reader release. Currently only `media/` is reserved.

Registered v2 extensions:

| Name | Version | Meaning |
|---|---:|---|
| `io.github.susurrium.pkuhole.media` | 1 | `media/index.json` and content-addressed media files |
| `io.github.susurrium.pkuhole.studio-metadata` | 1 | Portable local tags and notes in `item.studioMetadata` |
| `io.github.susurrium.pkuhole.studio-sources` | 1 | Multiple Studio source records in `item.studioSources` |

## Reader and writer rules

- Writers emit the newest revision they implement and retain `toolVersion` for
  v2.0 compatibility.
- Readers validate structure, limits, timestamps, source semantics, and
  required extensions before importing.
- Archive identity is content hash first. `runId` is producer-scoped audit
  metadata and must not contain an account identifier.
- Login credentials, cookies, tokens, stable account fingerprints, and raw
  UUID credentials are forbidden in portable archives.
- `source: referenced` is context-only and must not become a follow/write
  target.
- `fetchStatus: partial` means absence is unknown, not authoritative deletion.
