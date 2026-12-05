# Deploying botterfly.co.uk

The site is a static Astro build. Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes the `dist/` folder to GitHub Pages. The public URL is **https://botterfly.co.uk**.

That URL is set in `astro.config.mjs` (`site`) and in `public/CNAME`.

The DNS addresses below were checked against GitHub’s documentation on 5 December 2026: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). The four A records match the addresses GitHub publishes for apex domains. GitHub also publishes AAAA records; those are listed under step 2 as an optional addition.

## 1. Enable Pages, source = GitHub Actions

1. Open the repository on GitHub: `botterflyuk/botterfly-website`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

GitHub’s current docs say that when the publishing source is a GitHub Actions workflow, a `CNAME` file in the built site is not applied on its own. This repo still ships `public/CNAME` (containing `botterfly.co.uk`) so the domain is recorded in the project and in the artifact.

In the same Pages settings, under **Custom domain**, enter `botterfly.co.uk` and save. Do this before changing DNS, so this repository is the one that claims the domain.

GitHub also recommends verifying the domain (Pages settings, or the organisation’s verified domains) before pointing DNS at it. Verification reduces the risk of someone else attaching the domain to a different repository.

The workflow runs on every push to `main`. If you turn on Pages after the first merge, open the **Actions** tab and re-run **Deploy to GitHub Pages**.

## 2. GoDaddy DNS

Checked against the GitHub docs linked above.

**Do not touch email.** Leave every MX record exactly as it is. Do not edit or delete Google Workspace verification TXT records, SPF, DKIM, or DMARC. The website deploy does not send or receive mail. `hello@botterfly.co.uk` keeps working only if those records stay in place. Do not turn on GoDaddy’s own email product for this domain.

In GoDaddy DNS for `botterfly.co.uk`:

**Apex** — four A records, host `@`, one value each:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Remove any existing apex A or AAAA records that point at GoDaddy parking or forwarding. While doing that, do not remove MX records or mail-related TXT records.

**www** — one CNAME:

| Type | Name | Value |
| --- | --- | --- |
| CNAME | `www` | `botterflyuk.github.io` |

The target is the organisation host `botterflyuk.github.io`. It does not include the repository name, and it does not include `https://`. With the custom domain in Pages set to `botterfly.co.uk`, GitHub redirects `www.botterfly.co.uk` to the apex.

If GoDaddy has domain forwarding turned on for the apex or for `www`, turn it off. Forwarding conflicts with these records.

**Optional IPv6.** GitHub also publishes these AAAA records for `@`. They are not required for the site to load over IPv4, and GitHub recommends them alongside the A records:

- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8002::153`
- `2606:50c0:8003::153`

DNS can take up to 24 hours to propagate. Check with:

```bash
dig botterfly.co.uk +noall +answer -t A
dig www.botterfly.co.uk +nostats +nocomments +nocmd
```

The apex answers should be the four A addresses above. The `www` answer should be a CNAME to `botterflyuk.github.io`.

## 3. Enforce HTTPS

After the domain is attached and GitHub has issued a certificate, return to **Settings → Pages** and tick **Enforce HTTPS**.

The checkbox stays disabled until the certificate exists. GitHub says that can take up to 24 hours after DNS is correct. Do not turn the option off again once it is on.

## 4. Email stays on Google Workspace

MX records for Google Workspace must not be changed, deleted, or replaced while the website DNS is updated. Nothing in this repository configures mail. Only the apex A records (and the optional AAAA records) and the `www` CNAME are for the site.

## Formspree endpoint

Until an endpoint is set, the contact block shows mailto links to `hello@botterfly.co.uk`, and the address is also written out on the page and in the footer.

To turn on the form, create a form in Formspree and then either:

- paste the endpoint into `FORMSPREE_ENDPOINT` in `src/config.ts` and push to `main`, or
- add a repository secret named `PUBLIC_FORMSPREE_ENDPOINT` whose value is the full URL (`https://formspree.io/f/xxxxxxxx`), then re-run **Deploy to GitHub Pages**.

The value has to be an `https` URL. Anything else is ignored and the mailto buttons stay.

Changing the endpoint needs a new build. It is not read in the browser at runtime.

## Company number

`companyNumber` in `src/config.ts` is the only place the company number is stored. It is currently `[to be added]`. The footer and the privacy page both read it from there. Replace that placeholder and push to `main`.

## Privacy policy

`/privacy` is a UK GDPR notice for this website: the controller, the Shelton Street address, the enquiry form, GitHub Pages hosting, and Google Workspace mail. Have it read by whoever signs off the company’s legal pages. If you stop using Formspree, GitHub Pages, or Google Workspace, update that page in the same change.

## Local build

```bash
npm install
npm run dev
npm run build
```

`npm run build` writes the static site to `dist/`.
