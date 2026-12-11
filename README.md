# Skyyatra Holidays

## Local preview

Use Node.js 22 or 24. Extract the ZIP and open the folder containing package.json in VS Code. Run these commands in its terminal.

```sh
npm ci
npm run dev
```

Open the Local URL printed in the terminal. Leave the terminal running while editing. Use Ctrl+C to stop.

## Production

Run `npm run build` followed by `npm start` after installing dependencies.

## Content and enquiry

The website can run with its built-in destination and package data. Strapi and its database are a separate service. If you already have a working Strapi instance, set `NEXT_PUBLIC_STRAPI_URL` to its public HTTPS base URL in both environments, enable the site's origin in Strapi CORS, and rebuild so the browser receives the setting. Use `CMS_INTERNAL_URL` only if a separate server-reachable origin is needed. Keep any `STRAPI_API_TOKEN` in GoDaddy's Secrets settings. Do not add tokens to public variables.

The enquiry form opens WhatsApp. Verify the recipient number and mailbox before sharing the website publicly. The existing booking form keeps bookings in the visitor's browser.
"# skyyatara" 
