# SharpQuote

A demo MVP for South African event-equipment hire administrators. The planned workflow turns pasted enquiries into editable event and equipment details, highlights uncertainty, prepares a clarification message, and exports a human-reviewed CSV.

## Current scope

Phase 0 (SQ-001–SQ-003) is complete: React + TypeScript + Vite foundation, a minimal placeholder page, linting, type checking and component/tooling tests. SQ-004 has not started. Extraction, review, catalogue matching and CSV export are not implemented. No backend, customer data, credentials or external service integration is required.

## Requirements and local setup

Use Node.js 22.18.0 and npm 10.9.3 for the documented setup. This Node version satisfies the installed Vite, Vitest and jsdom engine requirements.

Run from the repository root:

```powershell
npm --prefix frontend ci
npm --prefix frontend run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. Stop with Ctrl+C. Keep the development server bound to localhost.

## Production build

```powershell
npm --prefix frontend run build
npm --prefix frontend run preview -- --host 127.0.0.1
```

The build runs TypeScript checking and creates `frontend/dist/`. Preview serves the build locally; it does not deploy it.

## Development checks

ESLint, a separate TypeScript check, and Vitest component tests are configured. Run these commands from the repository root:

```powershell
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test
npm --prefix frontend run test:tooling
npm --prefix frontend run build
```

For watch mode, run `npm --prefix frontend run test:watch`. Tests use jsdom and Testing Library; the smoke test checks the accessible SharpQuote heading. These component tests do not replace browser, mobile or keyboard checks.

TypeScript is kept on the 5.9 release line for compatibility with the configured typescript-eslint peer requirements. Use the project lockfile with `npm ci`; do not bypass peer checks with `--force` or `--legacy-peer-deps`.

Stop the Vite development server before running `npm ci` on Windows, because a running server can lock native dependencies during reinstallation.

### Temporary lint dependency override

`frontend/package.json` overrides only the `minimatch` dependency of `@typescript-eslint/typescript-estree@8.72.2` to version `11.0.8`. This addresses [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249). It crosses the consumer's declared major-version range and is supported here by targeted compatibility checks, rather than an upstream compatibility guarantee.

`npm --prefix frontend run test:tooling` verifies the parser resolves the reviewed version, checks file-pattern matching, and exercises the parser's project-service allowlist and rejection paths. Run it alongside the standard checks whenever the lint dependencies change.

Reassess the override when upgrading typescript-eslint. Remove it once the upstream dependency range and resolved lockfile use a patched minimatch release, then update/remove the override-specific version assertion, perform a clean `npm ci`, and rerun all checks and `npm audit`. The version-scoped override will not apply automatically to a newer parser release.

## References

- [AI development rules](docs/AI_DEVELOPMENT_RULES.md)
- [Development plan](docs/DEVELOPMENT_PLAN.md)
- [Product specification](docs/SharpQuote_Developer_Handoff/SharpQuote_Product_Specification.md)
- [Developer handoff](docs/SharpQuote_Developer_Handoff/DEVELOPER_HANDOFF.md)

`docs/SharpQuote_Developer_Handoff/` is the canonical product reference folder. It contains the Markdown specification, developer handoff, design reference and fictional JSON examples.

## Git hygiene

The root `.gitignore` excludes dependencies, build/test output, Python environments, logs and local environment files while allowing `.env.example`. Never put secrets in frontend environment variables: values used by frontend code may be shipped to the browser. Do not commit real customer enquiries.

The root `.gitattributes` normalizes source and documentation to LF line endings and treats PNG artwork as binary.
