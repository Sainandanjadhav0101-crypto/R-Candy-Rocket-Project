# Security and Content-Safety Policy

## Scope

This policy covers two kinds of issue:

1. **Software security** issues in the website source code or its dependencies.
2. **Hazardous-content** issues: any material in this repository or website that could enable unsafe or illegal activity, such as propellant preparation, motor construction, ignition or testing instructions, or performance optimisation guidance.

## Supported versions

Only the latest commit on the `main` branch is maintained.

## Reporting

- **Do not** open a public issue that reproduces hazardous content or an exploitable vulnerability.
- Use GitHub's **private vulnerability reporting** (Security tab → *Report a vulnerability*) on the repository, or contact the maintainer privately via [@Sainandanjadhav0101-crypto](https://github.com/Sainandanjadhav0101-crypto).
- Include the file path or page URL and a short description.

## Response

- Hazardous content will be removed as a priority once confirmed.
- Software vulnerabilities will be assessed, fixed and acknowledged where appropriate.

## Website security design

- The site is a static export with no server-side code, database, forms, cookies, analytics or external APIs.
- `vercel.json` applies security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Dependencies are pinned through `website/package-lock.json`; run `npm audit` in `website/` periodically.
