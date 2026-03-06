# trilon.dev

Minimal personal profile site for [trilon.dev](https://trilon.dev).

## Stack

- **React** + **Vite**
- Deployed on **Cloudflare Pages**

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy

Connected to Cloudflare Pages via GitHub integration.  
Push to `main` → automatic deploy to **trilon.dev**.

### Cloudflare Pages Settings

| Setting         | Value         |
|-----------------|---------------|
| Build command   | `npm run build` |
| Output directory| `dist`        |
| Framework preset| Vite          |
