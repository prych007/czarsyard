import { defineConfig } from 'vite';

const repository = process.env.GITHUB_REPOSITORY;
const repositoryName = repository?.split('/')[1];
const ownerName = repository?.split('/')[0];
const isUserOrOrganizationSite =
  repositoryName && ownerName &&
  repositoryName.toLowerCase() === `${ownerName.toLowerCase()}.github.io`;

export default defineConfig({
  // GitHub Pages project sites need /repository-name/.
  // User/organization sites and local development use /.
  base: process.env.GITHUB_ACTIONS && repositoryName && !isUserOrOrganizationSite
    ? `/${repositoryName}/`
    : '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
