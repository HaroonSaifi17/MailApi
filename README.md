# Mail API

![Express](https://img.shields.io/badge/Express-16324f?style=flat) ![MongoDB](https://img.shields.io/badge/MongoDB-126e65?style=flat) ![Nodemailer](https://img.shields.io/badge/Nodemailer-455a79?style=flat)

Save Campus Chronicles newsletter subscriptions and deliver a confirmation email through Gmail.

## Getting started

Configure `USERNAME`, `PASSWORD` (a Gmail app password) and `MONGODB_URI` in `.env`. Send one address in the `mail` field using JSON or URL-encoded data to `POST /` on port 4040. Configure rate limiting before exposing this endpoint publicly.

Use Node.js 24 and Bun.

```sh
bun install --frozen-lockfile
bun run start
```

Run the HTTP regression test with `bun run test`.
