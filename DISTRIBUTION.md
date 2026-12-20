# Installed DSH package snapshot

This repository preserves the installed **@local/max-tokens-continue** package, version **1.1.0-english.20261023**, captured on 2026-10-30. It is a package mirror, including the English customizations present in this installation, where applicable.

Upstream project: Local extension maintained by arzvaak.

Original authors retain ownership of their work. Existing license and attribution files are retained. Some installed packages contain built JavaScript without the complete development source or build scripts; this snapshot does not claim to be a reproducible source build. See the upstream project for development sources and its current documentation.

`INSTALLED-PACKAGE.json` records SHA-256 hashes for every file copied from the installed package. Additional distribution documentation and license files are not part of that original-file inventory. Package identifiers, dependency versions, executable files, and plugin configuration are unchanged.

Use the archive attached to the `installed-1.1.0-english.20261023` GitHub release when you need this captured package. DSH must meet the package's peer dependency requirements. Publication here does not establish compatibility with other DSH versions or operating systems.

## Packaging the current version

Run `npm test` and `npm pack` from the repository root. The prepack check inspects the npm file list and rejects missing artwork, the plugin entry point, or the Cordis patch. Attach the resulting tarball to the release for the matching package version. The historical inventory above describes the earlier snapshot.
