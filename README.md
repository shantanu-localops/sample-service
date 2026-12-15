# sample-service

Minimal Node.js HTTP server with no Dockerfile, used to test LocalOps provisioner's
Railpack builds.

- `GET /` returns JSON with the Node version and time
- `GET /health` returns `ok`
- Listens on `PORT` (default 3000)
