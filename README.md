# PlatypusFN (Static GitHub Pages Site)

This is a simple static website template for a YouTube channel called **PlatypusFN**.

## Customize

Edit `script.js`:

- `CHANNEL_URL` — your YouTube channel URL
- `VIDEO_IDS` — your latest video IDs
- `SOCIALS` — your social links (optional)

## Run locally (optional)

Any static server works. Examples:

- PowerShell: `python -m http.server 8080`
- Node: `npx serve`

Then open `http://localhost:8080`.

## Deploy to GitHub Pages

1. Create a GitHub repo and push these files.
2. In GitHub: **Settings → Pages**
3. **Build and deployment → Source:** “Deploy from a branch”
4. Choose **Branch:** `main` and **Folder:** `/ (root)`

Your site will be available at your GitHub Pages URL after it finishes building.

Notes:

- This site uses relative links, so it works for both `username.github.io` and project pages like `username.github.io/repo-name/`.
