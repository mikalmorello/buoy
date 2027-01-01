# Buoy

A DigitalOcean help guide for Node projects. A static page: Pug and Sass in `src/`, images in `public/`.

```bash
npm ci
npm test
npm run preview   # builds dist/ and serves it on http://localhost:8080
```

## Deploying
Pushing to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes to GitHub Pages at
https://mikalmorello.github.io/buoy/. The repo's Pages source must be set to **GitHub Actions**.

## Keeping it current
The steps follow DigitalOcean's Node.js 1-Click Droplet (Ubuntu 24.04, Node.js 24, Nginx, PM2). Checked December 2026 against:
- https://docs.digitalocean.com/products/marketplace/catalog/nodejs/
- https://docs.digitalocean.com/products/droplets/how-to/connect-with-ssh/
- https://docs.digitalocean.com/products/droplets/how-to/connect-with-console/
- https://nodejs.org/en/about/previous-releases
- https://pm2.keymetrics.io/docs/usage/startup/
- https://www.mongodb.com/docs/atlas/security/ip-access-list/

The commands were checked against those docs, not run on a Droplet.

## Going back
The branch `pre-ai` holds the original Express version. Leave it untouched.

## Outside services
No API, database, key or account. Google Fonts supplies the heading font; without it the page uses a system font.

## Contact form
The Contact link opens the shared form in `public/contact-form.js`, kept the same on every site. Messages go through
Formspree (free plan).
