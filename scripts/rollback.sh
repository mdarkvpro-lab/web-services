#!/usr/bin/env bash
# Put the previous production deploy back live, then wait for /api/health.
# Usage: scripts/rollback.sh            -> the deploy before the current one
#        scripts/rollback.sh <deploy_id> -> a specific deploy
set -euo pipefail
SITE=97b18d69-e91b-40cf-9a6b-1971f1491715
URL=https://web-services-ma.netlify.app
cd "$(dirname "$0")/../app"
if [ $# -ge 1 ]; then TARGET=$1; else
  TARGET=$(npx -y netlify-cli api listSiteDeploys --data "{\"site_id\":\"$SITE\",\"production\":true,\"state\":\"ready\",\"per_page\":5}" 2>/dev/null \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const d=JSON.parse(s);process.stdout.write(d[1].id)})')
fi
echo "Restoring deploy $TARGET"
start=$(date +%s)
npx -y netlify-cli api restoreSiteDeploy --data "{\"site_id\":\"$SITE\",\"deploy_id\":\"$TARGET\"}" >/dev/null
for i in $(seq 1 60); do
  if curl -fsS "$URL/api/health" | grep -q '"ok":true'; then echo "Healthy after $(( $(date +%s) - start ))s"; exit 0; fi
  sleep 2
done
echo "Still not healthy after 2 minutes" >&2; exit 1
