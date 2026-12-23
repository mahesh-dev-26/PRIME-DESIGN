# PRIME DESIGN website

1. GitHub: create a new repository and upload everything inside this folder (keep the `public` and `src` folders).
2. Cloudflare dashboard > D1: create a database named `prime-design-db`.
3. Open its Console, paste the contents of `schema.sql` and run it.
4. Copy the Database ID into `wrangler.jsonc` (edit on GitHub and commit).
5. Cloudflare > Workers & Pages > Create > import your GitHub repository (Worker name: prime-design). Deploy.
6. In the Worker's settings, add your custom domain.

See enquiries in the D1 Console: `SELECT * FROM enquiries ORDER BY id DESC;`
