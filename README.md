# CZARSYARD

Static business website using the existing HTML, CSS and JavaScript, Vite for local development/builds, and GitHub Pages for hosting.

## Requirements

- Node.js 22 or newer
- npm
- Git

## First-time setup

1. Keep your existing `index.html`, CSS, JavaScript and image files in the project root (or their current folders).
2. Back up your current `package.json`, then merge the scripts and Vite dependency from the supplied `package.json`. If the existing file has project-specific dependencies, preserve them.
3. Copy the supplied configuration files and `.github/workflows/deploy.yml` into the repository.
4. From the project root, run:

   ```powershell
   npm install
   ```

   This creates/updates `package-lock.json`. Commit that file.

## Run locally

```powershell
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Create and preview a production build

```powershell
npm run build
npm run preview
```

The production website is generated in `dist/`. Do not edit files inside `dist/`; it is generated during each build.

## Publish with GitHub Pages

1. Push the project to the GitHub repository's `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Ensure the workflow file exists at `.github/workflows/deploy.yml`.
5. Push a commit. GitHub Actions will install dependencies, build `dist/`, and deploy it.
6. Open the Pages URL shown in **Settings → Pages** or in the successful workflow deployment.

The Vite configuration automatically uses `/<repository-name>/` for a GitHub Pages project site and `/` for a `owner.github.io` site. For a custom domain, add your domain in **Settings → Pages** and follow GitHub's DNS instructions. Preserve any existing `CNAME` file.

## Important notes

- Keep the existing website files. This setup does not generate a new design or replace your `index.html`.
- Use relative asset paths where possible, for example `./images/logo.png` and `./styles.css`.
- Do not commit `.env` files or secrets. A public static website cannot safely contain private API keys.
- If your default branch is not `main`, update the `branches` value in `.github/workflows/deploy.yml`.
- If your project already has a `package.json`, merge rather than blindly overwrite it. Preserve existing dependencies and scripts that the site uses.
