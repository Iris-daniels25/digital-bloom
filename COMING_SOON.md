# Coming Soon and launch builds

`src/config/siteMode.js` controls Coming Soon. Keep it set to `true` until the owner approves launch. Privacy and Terms are readable in both modes.

Run `npm run dev` and add `?preview=full` in a browser tab to see the full site. Use `?preview=reset` to clear the override. The production build ignores both. Use a loopback-only or access-controlled preview when working on a release candidate.

`npm run build` generates static route entry points, a sitemap and robots.txt alongside Vite's assets. Coming Soon hides commercial pages from indexing and omits those pages from the sitemap. To test an isolated full-site build, copy the project outside the live workspace, set the flag to false only in that copy, and build there. Use a static server that returns the bundled 404 page with status 404 for unknown paths.

GitHub Actions runs the release checks on pull requests and main pushes. Publishing requires a separate manual dispatch from main. See [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) for owner approvals, account configuration, and verification.
