# EZJOT

In the name of God, the merciful, the gracious

## What is it

EZJOT is a lightweight, web-based note-taking application. Access it online at [ezjot.calypsocloud.one](https://ezjot.calypsocloud.one/).

## Features

- Fast and minimal note-taking
- Accessible from any browser
- Simple, distraction-free interface
- Save text up to **1000 characters**, retrieve with a key
- Optional password protection
- **Burn after reading** — text deletes itself after one read
- **Autopurge** — every paste is wiped weekly (Saturday 03:00)

## Tech Stack

- **Backend:** Bun + [Elysia](https://elysiajs.com), SQLite, OpenAPI at `/api/v1`
- **Frontend:** React (Vite), Tailwind CSS v4
- **Other:** Docker (non-root), weekly purge, CSP + security headers

## Getting Started

Requires [Bun](https://bun.sh/) ≥ 1.2.

```bash
bun install             # backend + frontend dependencies
bun dev                 # runs API (port 5000) + Vite dev frontend together
bun run build:client    # production frontend build into public/
bun start               # serve API + built frontend on port 5000
bun test                # backend test suite
```

## Run with Docker Compose

1. Copy the example compose file:

   ```bash
   cp compose.example.yml compose.yml
   ```

2. Start it:

   ```bash
   docker compose up -d
   ```

You should see ezjot at http://localhost:5000. Its data lives in `./ezjot-data`; back that folder up.

The app wipes all pastes itself, weekly on Saturday at 03:00 (container time).

## Run behind a reverse proxy

ezjot works behind any reverse proxy (Traefik, Caddy, nginx, a cloud load balancer) or none. Point the proxy at port 5000 of the container.

- **HTTPS**: serve ezjot over HTTPS so pastes are not sent in the clear.
- **Client IP**: nothing to set. ezjot reads `X-Forwarded-For` only when the connection comes from a private or loopback address, which is where a proxy on the same host or Docker network connects from. Don't publish its port to the internet directly.

## Limitations

- Maximum character limit: **1000** characters per text.
- No user accounts or permanent storage. Texts are temporary.

## License

MIT License.

---

Created with Bun, React, and love.

## Development

Setup, commands, tests, linting and the `development` → `master` release flow are in [DEVELOPER.md](DEVELOPER.md). Changes are listed in [CHANGELOG.md](CHANGELOG.md).
