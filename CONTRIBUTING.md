# Contributing to ZORET

Thank you for helping improve ZORET.

## Working principles

- Preserve the existing product identity, interface and working functionality unless a change is explicitly approved.
- Prefer small, reviewable changes.
- Do not represent sample data as live.
- Attribute external data and make freshness visible.
- Keep secrets and personal data out of source control and logs.
- Maintain the read-only product boundary.

## Change process

1. Describe the problem and expected user outcome.
2. Identify affected routes, components, providers and tests.
3. Implement the smallest complete change.
4. Add or update tests.
5. Run lint, tests and production build.
6. Update relevant documentation and status labels.

## Pull request checklist

- [ ] User impact and behavior are clear.
- [ ] No credentials or private data are included.
- [ ] Demo/live states are correctly labeled.
- [ ] Errors, empty states and stale data are handled.
- [ ] Tests pass.
- [ ] Documentation matches the implementation.
