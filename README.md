# Ulo Obi Design Studio website

The studio's site, moved from Webflow to Nuxt 4 (Vue 3). It is built into plain static files and hosted on Netlify. Needs Node 24 and pnpm (`npm install -g pnpm`).

## What do I run?

| I just... | Run |
| --- | --- |
| Opened the project, or pulled new changes | `pnpm install` |
| Want to work on the site | `pnpm dev`, then open <http://localhost:3002> |
| Changed the projects in Webflow | Export the CSV, replace `cms/projects.csv`, then `pnpm sync` |
| Changed a font, favicon or the share image | Replace the file in `public/` (see [Fonts, favicons and share image](#fonts-favicons-and-share-image)), nothing to run |
| Am about to push | Follow [Before every push](#before-every-push) |

`pnpm dev` and `pnpm generate` run the sync by themselves, so after replacing the CSV you can also just restart `pnpm dev`. Running `pnpm sync` on its own is the quickest way to see whether something failed.

## Before every push

Do these in order. The whole point is that the files the site needs end up **in GitHub**, so Netlify never has to reach Webflow.

1. **If the CMS changed:** in Webflow, export the Projects collection as CSV and replace `cms/projects.csv`.
2. **Run `pnpm sync`.** It should end with `images: ... 0 failed`. If it lists failed downloads, run it again. If they keep failing, a link in the CSV is wrong or Webflow no longer serves that file.
3. **Run `pnpm generate`.** It must end with `Build complete`.
4. **Run `pnpm preview`** and click through Home, Portfolio (page 2 too), one project page and Contact. Check images, fonts and the first service opening on Home.
5. **Run `git status`.** New or changed files in these places must be committed, not left out:
   - `cms/projects.csv`
   - `app/data/projects.ts` (generated, do not edit by hand)
   - `public/assets/projects/` (project images and videos)
   - `public/fonts/`, and the images in `public/` (favicons, share image)
6. `git add .`, then `git commit -m "what changed"`, then `git push`. Netlify rebuilds by itself.

Optional: `pnpm lint:fix` and `pnpm typecheck` tidy the code and look for mistakes. They are not needed to publish.

## How the projects work

- **Webflow is the source for the project text and images.** Edit them there, export the CSV, run `pnpm sync`.
- `pnpm sync` does two things: it rewrites `app/data/projects.ts` from the CSV, and it downloads any project image or video that is not in `public/assets/projects/` yet. Files already there are skipped.
- Every page reads from `app/data/projects.ts`: Home "Featured projects", Portfolio, and `/projects/<slug>`. Changing a project's slug in the CMS changes its address.
- **Photos on Cloudinary (best for new projects):** paste the plain Cloudinary link in the CMS. The site asks Cloudinary for a compressed copy in the right size, so nothing is downloaded. The main photo goes in "featured image link" (leave "Featured image" empty). For the gallery, add a plain text field called `Gallery links` and put one link per line. A Cloudinary link also replaces a Webflow photo with the same file name.
- **All other photos:** `pnpm sync` turns any PNG or JPG in `public/assets/` into one `.webp` (up to 1920px wide) and removes the PNG or JPG. To replace a photo, drop the new PNG or JPG in with the same name and run `pnpm sync`. In the code, always point to the `.webp`.
- In pages, show project photos with `<SiteImg>` instead of `<img>`.
- **Portfolio order and visibility:** the CMS "Sort order" and "show in portfolio" fields. It shows 8 per page (`PORTFOLIO_PER_PAGE` in `app/composables/useProjects.ts`).
- **Which projects feature on Home:** `app/data/home-featured.ts`. It lists project slugs for the left and right columns.
- If `pnpm sync` prints "empty in the CMS", those projects have blank fields (location, description, gallery...). Fill them in Webflow and export again.
- A project page appears only for slugs in the CSV, so a new project needs the CSV exported again.

## Fonts, favicons and share image

**Right now the fonts, favicons, share image and a Home video still load from Webflow, so keep the Webflow site published.** The version with these files in `public/` is in the `backup-all-work` branch. Once they are brought back, the notes below apply.

| What | Where | Notes |
| --- | --- | --- |
| Century Gothic and Helvetica | `public/fonts/` | Declared in `app/assets/css/webflow/webflow.css` (`@font-face`) |
| Browser tab icons | `public/favicon-light.png`, `public/favicon-dark.png` | 32 x 32. Light is for light browsers, dark for dark ones |
| iPhone home-screen icon | `public/apple-touch-icon.png` | 180 x 180 |
| Social share image | `public/og-image.png` | 1200 x 630. Shown when the site is shared on WhatsApp, LinkedIn, etc. |

- **To replace a favicon or the share image:** save the new file over the old one with the same name, then commit. Browsers keep favicons for a long time, so check in a private window.
- **To change a font:** put the file in `public/fonts/` and change the matching `@font-face` in `webflow.css`.
- `scripts/sync.mjs` has a `SITE_FILES` list. It only downloads those files from Webflow when they are missing, which was needed once. It is not needed again.
- **Share links:** the share image needs the full web address. Netlify supplies it. If a different address is needed, set `SITE_URL` in Netlify (Site settings, then Environment variables).
- Century Gothic and Helvetica are commercial fonts. Keep your licence for web use on file.

## Forms

The two Contact page forms (Quick message, Full project brief) go to Netlify Forms, which stores them and emails a notification.

- The fields are in `app/pages/contact.vue`. Sending is handled by `app/components/widgets/NetlifyForm.vue`.
- **If you add, rename or remove a field, make the same change in `public/__forms.html`.** Netlify reads that file to learn the fields, and drops answers it doesn't know about.
- Once, in Netlify: Forms, "Enable form detection", then deploy again. Add an email notification for form submissions.
- Forms are only stored and emailed on the live site, not from localhost.
- The toast texts are at the top of `NetlifyForm.vue`.

## Hosting (Netlify)

`netlify.toml` already holds the settings: it runs `pnpm generate`, publishes `dist` (on Netlify, Nuxt puts the site there instead of `.output/public`), and uses Node 24 with `APP_ENV=production`. Connect the GitHub repo in Netlify and every push to the main branch rebuilds the site.

## Where things are

```text
app/
  pages/              One file per page (index, about, services, portfolio, contact, projects/[slug])
  components/
    partials/         Navbar, footer, PageLoader (the first-visit logo intro, used in app.vue)
    widgets/          Reusable pieces: buttons, accordion, project cards, steps
    modals/           ImageLightbox (the full-view image popup on project pages)
  data/               projects.ts (generated), home-featured.ts
  composables/        useProjects.ts (portfolio paging, featured), useModal.ts
  plugins/
    webflow.client.ts Loads Webflow's animation scripts (they stay, see below)
    lenis.client.ts   Smooth scrolling. SMOOTHNESS near the top sets the feel (lower is slower)
  assets/css/         webflow/ (the exported styles), custom/main.css (our own tweaks)
cms/projects.csv      The Webflow CMS export
modules/sync-cms.mjs  Runs the sync when dev or generate starts
scripts/sync.mjs      The sync itself (pnpm sync)
public/               Files served as they are: assets/, fonts/, js/, icons
```

Page text (the About, Services and Home copy) is written directly in the page files in `app/pages/`.

## The intro screen

`app/components/partials/PageLoader.vue` is the logo intro (Ụ Ó, then Ụlọ Óbì, then the screen lifts). It plays once per browser session and is skipped for people who have reduce motion switched on. To see it again while testing, open a private window. To turn it off, delete `<PageLoader />` from `app/app.vue`. The animation is plain CSS at the bottom of that file; the timings are in seconds there.

## Not finished yet

Update this list as things get done.

- **Footer form:** hidden and not connected to anything.
- **Animations:** the existing ones stay on Webflow's scripts in `public/js/`, loaded by `webflow.client.ts` with GSAP loaded first. Leave them as they are. New animations are written in Nuxt with GSAP. The Home project cards do not fade in yet.
- **Clean-up:** the template demo pages are still in `app/pages/` but are switched off by `ignore` in `nuxt.config.ts`, so they are not on the site. Image `alt` text is missing in places.

## If something goes wrong

| Problem | Try |
| --- | --- |
| Project images or the whole project page missing | Run `pnpm sync`. For a new project, export the CSV again first |
| Wrong or fallback font | Check the file is in `public/fonts/` and committed |
| `pnpm` is not recognised | `npm install -g pnpm`, then open a new terminal |
| "Unsupported engine" | `node -v` must be 24.15 or higher |
| Red underline on `lenis` or `gsap` in VS Code | `pnpm install`, then in VS Code run "TypeScript: Restart TS Server" |
| Odd errors after an update | Delete `node_modules` and `.nuxt`, then `pnpm install` |
| Site looks fine locally but images are missing on Netlify | The images were not committed. Commit `public/assets/projects/` and push |

Built from the `boilerplate-v26` starter.
