# Security checklist

- Keep AI provider keys and Studio tokens only in backend environment variables.
- Never commit `.env`, tokens, database files, or private user data.
- Backend checks roles for every Studio endpoint; hiding a button is not authorization.
- Only creator credentials can publish releases and shared knowledge.
- Developer credentials can create drafts but cannot publish.
- Use long unique secrets; rotate immediately if exposed.
- Before public launch: replace shared bearer tokens with real per-person authentication, add rate limits, audit logs, input/file validation, backups, monitoring, and independent security review.
- Do not treat this starter as production-secure without completing the checklist.
