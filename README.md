# Rahul Pujari

An AI engineering and forward-deployed engineering portfolio with a companion AI Tools dashboard.

## Run locally

```sh
npm ci
npm run dev
```

The project index is at `/`, Brightstar is at `/projects/brightstar/`, and the Tools dashboard is at `/tools/`. Each has a static HTML entry for direct visits on GitHub Pages.

## Edit content

- Project index content is in `src/projectIndex.ts`.
- Project source material is in `src/caseStudies.ts`. The Brightstar page and contact links are in `src/App.tsx`.
- The dashboard and its sample evaluation are in `src/pages/Tools.tsx`.
- The public résumé is `public/rahul-pujari-resume.pdf`.

## Publish

Run `npm run build` and publish the contents of `dist/` through the existing GitHub Pages publishing source. The artifact includes the apex domain CNAME and the `/tools/` entry.

For the separate tools host, run `npm run build:tools` and deploy `dist-tools/` as a second static site. Bind `tools.rahulpujari.com` to that site and add the DNS record the hosting provider supplies. If using GitHub Pages for both, use a second Pages repository for the subdomain and configure its custom domain before adding the DNS record.

Once the tools host serves the dashboard over HTTPS, set `VITE_TOOLS_URL=https://tools.rahulpujari.com/` when building the portfolio and republish. Until then, the portfolio opens its local `/tools/` page in a new tab.
