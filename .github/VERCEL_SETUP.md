# Vercel Deployment Setup

This repository is configured to automatically deploy to Vercel using GitHub Actions.

## Features

- **Production Deployments**: Automatically deploys to production when pushing to the `main` branch
- **Preview Deployments**: Creates preview deployments for all pull requests
- **PR Comments**: Automatically comments on PRs with the preview deployment URL

## Setup Instructions

### 1. Create a Vercel Project

1. Go to [Vercel](https://vercel.com) and sign in
2. Create a new project and link it to this repository (or create it manually)
3. Note down your project settings

### 2. Get Your Vercel Credentials

You'll need three pieces of information:

#### Get your Vercel Token:
1. Go to https://vercel.com/account/tokens
2. Create a new token with a descriptive name (e.g., "GitHub Actions")
3. Copy the token (you won't be able to see it again)

#### Get your Organization ID:
1. Go to your Vercel dashboard
2. Go to Settings → General
3. Copy your "Organization ID" (or "Team ID")

#### Get your Project ID:
1. Go to your project in Vercel
2. Go to Settings → General
3. Copy your "Project ID"

### 3. Add GitHub Secrets

Add the following secrets to your GitHub repository:

1. Go to your repository on GitHub
2. Navigate to Settings → Secrets and variables → Actions
3. Click "New repository secret" and add each of the following:

| Secret Name | Description |
|------------|-------------|
| `VERCEL_TOKEN` | Your Vercel authentication token |
| `VERCEL_ORG_ID` | Your Vercel organization/team ID |
| `VERCEL_PROJECT_ID` | Your Vercel project ID |

### 4. Configure Vercel Project Settings (Optional)

In your Vercel project settings, you may want to:

- Set the **Framework Preset** to "Vite"
- Set **Build Command** to `npm run build` (or leave as default)
- Set **Output Directory** to `dist` (default for Vite)
- Set **Install Command** to `npm install` (or leave as default)

### 5. Test the Workflow

1. Create a new branch and make a change
2. Open a pull request
3. The workflow will automatically create a preview deployment
4. Check the PR comments for the preview URL

## Workflow Details

The workflow (`vercel-deploy.yml`) runs on:

- **Push to main**: Creates a production deployment
- **Pull request**: Creates a preview deployment and comments with the URL

## Troubleshooting

### Deployment fails with "Project not found"

- Verify that `VERCEL_PROJECT_ID` is correct
- Ensure the project exists in your Vercel account

### Authentication errors

- Verify that `VERCEL_TOKEN` is valid and not expired
- Check that the token has the necessary permissions

### Build errors

- Test the build locally with `npm run build`
- Check Vercel logs for detailed error messages

## Manual Deployment

You can also deploy manually using the Vercel CLI:

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy preview
vercel

# Deploy production
vercel --prod
```

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vite Documentation](https://vitejs.dev/)
