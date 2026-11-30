# Security policy

## Scope

This repository contains the ZORET application and product documentation. Security issues may affect authentication, server routes, AI tool calling, provider integrations, data handling, dependencies, and deployment configuration.

## Reporting

Please do not publish exploitable vulnerabilities, credentials, tokens, private URLs, or personal data in public issues. Contact the repository owner privately through GitHub to coordinate responsible disclosure.

## Security requirements

- Never commit `.env`, API keys, access tokens, private keys, service-role keys, or wallet secrets.
- Keep provider and AI credentials server-side.
- Validate and bound all incoming requests.
- Apply rate limits and abuse protection to public AI endpoints.
- Do not log credentials, full auth tokens, or unnecessary personal data.
- Use least-privilege credentials.
- Review dependency and deployment security findings.
- Treat AI-generated financial analysis as untrusted output; do not let it initiate financial transactions.
- Keep the product read-only unless a separately approved security design establishes otherwise.

## Secrets handling

If a secret is committed, revoke or rotate it immediately. Removing it from the latest commit is not sufficient because it may remain in Git history.
