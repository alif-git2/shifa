# Production build fix

The project now uses Webpack for production builds instead of the default
Turbopack build path. It also retries transient static-page generation failures
and prevents the Supabase authentication proxy from handling Next.js internal
404/error routes.

## Run these commands in PowerShell

```powershell
cd "D:\Final app\Project"

Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

npm cache verify
npm ci
npm run build
```

The normal command now executes:

```text
next build --webpack
```

To test Turbopack later, use:

```powershell
npm run build:turbo
```

To get an expanded prerender stack trace, use:

```powershell
npm run build:debug
```
