# Kenny Perez Calix Portfolio

Static creator portfolio for photography, graphic design, and faith-rooted visual storytelling.

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: leave blank unless the files are inside a subfolder
- Deploy command: leave blank for Pages

The build copies the site files into `dist`, which is the folder Cloudflare should publish.

If your Cloudflare project is using Workers with a deploy command such as `npx wrangler deploy`, the included `wrangler.jsonc` points Wrangler to the same `dist` folder so it does not try to upload `node_modules` or the whole repository.
