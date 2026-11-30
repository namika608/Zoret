# Development setup

## Runtime and package manager

The audited source contains `bun.lock` and `bunfig.toml`; its README also documents an npm workflow. Prefer the package manager associated with the lockfile for reproducible installs. Confirm the supported runtime versions in CI before pinning them.

## Scripts from package.json

- `bun run dev` — start the Vite development server.
- `bun run build` — production build.
- `bun run build:dev` — development-mode build.
- `bun run preview` — preview a production build.
- `bun run lint` — run ESLint.
- `bun run test` — run Vitest once.
- `bun run test:watch` — run Vitest in watch mode.

Equivalent npm scripts may be used if dependencies are installed with npm, but do not mix package managers or lockfiles.

## Environment configuration

The chat route reads `LOVABLE_API_KEY` on the server. Supabase integration files are present. Other required environment variables must be established by inspecting the application configuration and deployment settings.

Create a local `.env` from a privately maintained example once the complete variable inventory is verified. Never commit real values. Do not copy the Lovable project's `.env` file into GitHub.

## Before merging changes

1. Install dependencies using the chosen package manager.
2. Run lint.
3. Run tests.
4. Run the production build.
5. Verify the affected user flow in a local or preview environment.
6. Update documentation when actual behavior or provider coverage changes.

The complete application source has not yet been mirrored into this repository at the time this document was first authored; these instructions reflect the audited Lovable project configuration.
