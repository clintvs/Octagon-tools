<p align="center">
  <a href="https://tools.octagonit.au"><img src="./public/wordmark.png" alt="Octagon Tools" width="640"></a>
</p>

# Octagon Tools

A free collection of practical browser-based tools for developers, system administrators and IT support teams, branded and maintained for [Octagon IT](https://octagonit.au).

Most tools run entirely in the browser. There is no account, advertising or analytics in this deployment. Lookup tools clearly make any request required to return results from an external public service.

This project is based on [IT-Tools](https://github.com/CorentinTh/it-tools) by Corentin Thomasset and the [Killer Tools](https://github.com/SteveTheKiller/killer-tools-site) fork by Steve Riley. Both source projects remain credited and the project retains the GPLv3 licence.

## Notable tools

- Exchange NDR and Windows error/event lookups
- Group Policy and port reference tools
- Domain, DNS and email-header inspection
- Microsoft 365 licence SKU decoding
- PowerShell command building
- JSON, YAML, TOML, Base64, QR, hashing and conversion utilities

## Development

Requirements:

- [Node.js](https://nodejs.org/) 22
- [pnpm](https://pnpm.io/) 10

```sh
pnpm install
pnpm dev
pnpm build
pnpm test
pnpm lint
```

Create a new tool with:

```sh
pnpm run script:create:tool my-tool-name
```

## Hosting on tools.octagonit.au

The included GitHub Actions workflow builds and deploys the site to GitHub Pages. The checked-in `CNAME` files reserve `tools.octagonit.au`.

1. Create or fork an Octagon-owned GitHub repository and push this directory to its `main` branch.
2. In repository settings, open **Pages**, select **GitHub Actions** as the source and set the custom domain to `tools.octagonit.au`.
3. In the DNS zone for `octagonit.au`, create `CNAME tools` pointing to `<github-account>.github.io`.
4. After DNS verification succeeds, enable **Enforce HTTPS** in Pages.

If an organisation owns the repository, use that organisation's GitHub Pages hostname as the CNAME target. If Cloudflare manages DNS, use DNS-only mode initially, then enable proxying after Pages has issued the certificate and the custom domain is healthy.

Cloudflare Pages, Azure Static Web Apps and Vercel can also serve the static build with:

- Build command: `pnpm build`
- Output directory: `dist`
- Node version: 22
- SPA fallback: `index.html`

GitHub Pages is the simplest low-maintenance option because DNS and HTTPS are the main infrastructure concerns.

## Contributing

Keep changes in the Octagon-owned fork, preserve the upstream GPLv3 notices and attribution, and run the production build before deployment.

## License

This project is licensed under [GNU GPLv3](LICENSE).
