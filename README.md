# Shree Krishna Logistics — SKL Website

This repository contains the demo website for Shree Krishna Logistics (SKL). It includes a demo freight broker front-end built with TypeScript and Vite and accompanying workspace tooling.

## Repository

- Repository name: `SKL---WEBSITE`
- Remote: https://github.com/BUDDHABHUSHAN23/SKL---WEBSITE.git

If you want to rename the remote repository on GitHub, go to the repository Settings → Repository name, and change it to your preferred slug (for example `skl-website`). After renaming on GitHub, update your local remote with:

```bash
git remote set-url origin https://github.com/<your-username>/<new-repo-name>.git
```

## Quick start

Prerequisites:

- Node.js (LTS)
- pnpm (recommended) — https://pnpm.io/installation

Install dependencies (from repo root):

```bash
pnpm install
```

Run the dev site for the freight-demo app:

```bash
cd artifacts/freight-demo
pnpm install
pnpm run dev
```

Build:

```bash
pnpm run build
```

Before deploying:

- Set `VITE_TRACK_API_URL` to the deployed Google Apps Script URL for live tracking.
- Set `VITE_ADMIN_PASS` only when the coordinator area is needed; it is client-side gating, not real authentication.
- Keep the video files in `artifacts/freight-demo/public/` available to the deployment upload. They are ignored by git because of their size.
- Deploy `dist/public` and preserve the SPA fallback in `public/_redirects` so direct page routes work.

Deploy (example using Cloudflare Pages):

```bash
# from artifacts/freight-demo after build
npx wrangler pages deploy dist/public --project-name shree-krishna-logistics
```

## Project structure

- `artifacts/freight-demo` — demo front-end app (Vite + React/TS)
- `lib/` — shared libraries and specs

## Contributing

1. Fork the repository
2. Create a branch for your work
3. Send a pull request with a clear description of the change

## License

This project is licensed under the MIT License.

---

If you'd like, I can also add a `LICENSE` file, contribution guidelines, or a GitHub Actions workflow for CI.
