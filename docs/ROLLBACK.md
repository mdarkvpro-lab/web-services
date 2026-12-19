# Rollback

Every production deploy stays on Netlify. Going back means putting an earlier deploy live again;
no rebuild, no git needed.

```
scripts/rollback.sh              # the deploy before the current one
scripts/rollback.sh <deploy_id>  # a specific one (Netlify: Deploys page)
```

The script restores the deploy, then polls `/api/health` until it answers `{"ok":true}`.

Database changes are not rolled back by this. Migrations must stay backwards compatible with the
previous deploy (add columns, never rename or drop in the same release).

## Drill, 2026-12-19

1. Good deploy live: `6b26fab6dd46f9685c3ce0d0`, health `{"ok":true,"store":"supabase"}`.
2. Deployed a deliberately broken build (health route returns 503). Live health: `503 {"ok":false,"drill":true}`.
3. Restored `6b26fab6dd46f9685c3ce0d0` with the Netlify API (`restoreSiteDeploy`).
4. API call took 3.6 s; health back to `{"ok":true}` 4.8 s after starting the restore.
5. The broken code was never committed.
