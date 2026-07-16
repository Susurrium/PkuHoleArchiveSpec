# PkuHole Archive Specification

PkuHole Archive Specification is the language-neutral contract shared by
PkuHoleToolkit, PkuHoleStudio, and other compatible producers or consumers.
It is a development-time specification, not a runtime dependency of either
application.

The current release is `2.1.0`. It keeps `schemaVersion: 2` and only adds
backwards-compatible metadata and extension declarations.

## Contents

- `spec/v2/`: normative specification and schemas for the ZIP envelope, manifest, data, and media index.
- `fixtures/v2/valid/`: archives every conforming reader must accept.
- `fixtures/v2/invalid/`: archives every conforming reader must reject.
- `fixtures/v2/archives/`: real ZIP goldens produced by Toolkit and Studio.
- `generated/`: development-time TypeScript and Go models generated from the normative schema.
- `COMPATIBILITY.md`: reader/writer and extension evolution rules.

Structural fixtures use an `{ "manifest": ..., "data": ... }` envelope so
every language can build focused test ZIPs without binary duplication. The
producer goldens complement those small structural fixtures and catch ZIP
container, compression, media, and serialization interoperability regressions.

## Validation

```powershell
npm ci
npm test
npm run generate
npm run vendor:workspace
```

Consumers vendor a released fixture set and its `VERSION` file. Generated
types and validators may be committed into a consumer repository, but no
consumer imports another application's runtime implementation.

`generated/` is reference code and a drift detector, not an application
runtime package. Toolkit and Studio remain free to use hand-written domain
models while their adapters and tests conform to the same schema and fixtures.

## Release workflow

1. Update `VERSION`, `package.json`, `package-lock.json`, and `CHANGELOG.md` together.
2. Run `npm run release:workspace` to regenerate types and verify both vendored consumers.
3. Commit the contract, create the matching `vX.Y.Z` tag, and push the tag.
4. The tag workflow validates the release again and publishes a source artifact.

`vendor:workspace` verifies the sibling repository identities before replacing
only their contract schemas and fixture directories. It never changes either
application's runtime implementation.
