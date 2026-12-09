# Digital Bloom

Install dependencies with `npm ci`. Run `npm run dev` and open the Vite URL. Append `?preview=full` to see the full site in that tab or `?preview=reset` to return to Coming Soon. See [COMING_SOON.md](COMING_SOON.md) for mode and build details.

## Checks

```sh
npm run lint
npx playwright install --with-deps chromium
npm test
npm run build
node scripts/check-static-pages.js
npm audit --audit-level=high
```

Playwright supplies mock endpoints and intercepts requests. Use `.env.example` as a reference for public provider endpoints. Keep private values out of browser environment variables. The existing Google Forms survey is separate from website submissions. See [OWNER_DECISIONS.md](OWNER_DECISIONS.md) for external configuration and [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) for release steps.

## Site and design

The React and Vite site uses custom CSS and GitHub Pages. It includes a service catalog, contact and inquiry forms, privacy and terms, a Community signup and a separate SkinSense page. The archived Shop bookmark leads to Services.

The dark editorial design uses a near-black background, cream text, a pink accent, serif display headings, Instrument Sans body text, and a script accent in the wordmark. The original logo source is `src/assets/digital-bloom-logo.png`. The flower-mark favicon is `public/favicon.svg`.

To enable inquiries and signup forms in a development preview, copy the public `VITE_FORMSPREE_ENDPOINT` value from `.env.example` into `.env.development.local`, then restart Vite. The existing endpoint receives inquiry and signup submissions; `formType`, `source`, and `consentType` identify the signup and its consent scope. The Pages workflow supplies the same endpoint for production builds.

For an authorized provider test, submit one clearly labeled test inquiry in the full development preview. Check the acknowledgment, all fields in Formspree, and the notification inbox. If a response is ambiguous, check the dashboard before retrying. See the owner decisions for setup and the workflow guide for manual follow-up.
