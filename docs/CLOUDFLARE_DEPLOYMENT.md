# Cloudflare Pages Deployment Guide

This document explains how to deploy the Chaoss Labs landing page to Cloudflare Pages.

## Prerequisites

- A Cloudflare account
- Git repository connected to Cloudflare Pages
- Node.js 20 or later (specified in `.node-version`)

## Configuration Files

The following files have been configured for Cloudflare Pages deployment:

### `.node-version`
Specifies Node.js version 20 for consistent builds.

### `public/_redirects`
Handles client-side routing for the React SPA by redirecting all routes to `index.html`.

### `vite.config.ts`
Updated to explicitly set `publicDir: 'public'` to ensure the `_redirects` file is copied to the build output.

## Deployment Setup

### Automatic Deployment via Git Integration

1. **Connect Repository to Cloudflare Pages:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to "Workers & Pages" → "Pages"
   - Click "Create a project" → "Connect to Git"
   - Select your repository and branch

2. **Configure Build Settings:**
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `build`
   - **Node version:** 20 (auto-detected from `.node-version`)

3. **Deploy:**
   - Click "Save and Deploy"
   - Cloudflare will automatically build and deploy your site
   - Future commits to the connected branch will trigger automatic deployments

### Alternative: Direct Upload via Wrangler CLI (Optional)

If you prefer manual deployments or need to deploy from your local machine:

```bash
# Install Wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build and deploy
npm run build
wrangler pages deploy build --project-name=chaoss-labs-landing
```

## Build Process

The build process:
1. Installs dependencies from `package.json`
2. Runs `npm run build` which executes `vite build`
3. Outputs production-ready files to the `build` directory
4. Copies files from `public/` (including `_redirects`) to the build output

## Environment Variables

If your application requires environment variables:

- Go to your project in Cloudflare Pages
- Navigate to "Settings" → "Environment variables"
- Add variables for production and/or preview environments
- For sensitive values, use the "Encrypted" option when adding variables

## Custom Domain

To set up a custom domain:

1. Go to your Cloudflare Pages project
2. Navigate to "Custom domains"
3. Click "Set up a custom domain"
4. Follow the instructions to configure DNS

## Troubleshooting

### Build Fails

- Check that Node version 20 is being used
- Ensure all dependencies are listed in `package.json`
- Review build logs in Cloudflare Dashboard

### 404 Errors on Routes

- Verify `public/_redirects` file is present
- Ensure the file contains: `/* /index.html 200`
- Check that `publicDir` is set in `vite.config.ts`

### Build Output Issues

- Confirm build directory is set to `build` (not `dist`)
- Verify `vite.config.ts` has `outDir: 'build'`

## Additional Resources

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Cloudflare Pages Git Integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
