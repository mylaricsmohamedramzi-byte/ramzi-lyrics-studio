# Project implementation rules

- Route browser database access through the generated Cloud client, and expose private interaction rows only through owner policies or narrowly scoped aggregate RPCs; this protects identities while public stats remain readable.
- Keep structural architecture decisions documented here; avoid additional client implementations because one configured client prevents credentials and auth sessions from diverging.
- Derive admin access only from the protected `user_roles` table through `has_role`; browser flags are editable and cannot authorize privileged UI.
- Reuse one private Realtime broadcast channel per content section and send only section/item identifiers so shared totals refresh without exposing private interaction rows.