# Boilerplate v26

A plain Nuxt 4 starter with login, data fetching, toasts, modals, a data table and demo pages. It is `boilerplate-main` rebuilt on current versions, with the same features and layout.

## Start it

You need [Node.js](https://nodejs.org) 24 and pnpm. To install pnpm, run `npm install -g pnpm`.

1. Open this folder in VS Code and open the terminal.
2. Copy `.env.example`, name the copy `.env`, and set `BASE_URL` to your API address.
3. Run:

```bash
pnpm install
pnpm dev
```

4. Open <http://localhost:3002>.

The Toasts, Images and Modals demos work straight away. Login, Table and Secret need an API that answers the addresses listed under [API](#api).

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Clears old build files and runs the app on your computer |
| `pnpm build` | Builds the app for a Node.js server |
| `pnpm generate` | Builds a static version |
| `pnpm preview` | Runs the finished build on your computer |
| `pnpm lint:fix` | Tidies the code style |
| `pnpm typecheck` | Looks for type mistakes |

## Starting a new project from this

**Update:**

- `package.json`: the project name
- `app/composables/useDefault.ts`: site title, description and share image
- `.env`: `BASE_URL` and `APP_ENV`
- `app/middleware/`: login rules and the pages they redirect to
- `app/assets/css/tailwind/`: font and theme

**Delete:**

- The demo pages in `app/pages/`
- `public/demo1.jpg`, `demo2.jpg` and `demo3.jpg`
- `app/components/modals/`, `app/components/partials/` and the `Sample...` files in `app/components/widgets/`
- `app/middleware/02.analytics.global.ts` and `app/types/assets.d.ts`

**Delete if you don't need them:**

- Login: `auth.ts`, `auth-page.ts` and `01.states.global.ts` in `app/middleware/`
- `usePut`, `useOnline`, and `usePaginate` with `Paginate.vue`
- `app/plugins/`, which only holds examples
- `ecosystem.config.cjs`, if you don't host with PM2

## Folders

```text
app/
  pages/         One file per page
  components/
    modals/      Sample modals
    partials/    Footer menu, and sample.vue to copy for new components
    shimmers/    Loading placeholders
    widgets/     Icon, image, dropdown, page numbers, share, toast
  composables/   Shared logic: useGet, useAuth, useToast, useModal...
  middleware/    Runs before a page opens, such as login checks
  plugins/       Runs when the app starts
  utils/         Small helpers for dates, numbers, text, arrays and objects
  types/         TypeScript types
  assets/css/    Styles
public/          Files served as they are
server/          Server code
```

Components, composables, utils and Vue functions are imported for you. So is every lodash function, with a prefix: `lodashMerge`, `lodashIsEmpty`.

## How to use the main parts

### Get and send data

```ts
const { data, error } = await useGet<Post>('/posts/1')
await usePost('/posts', { title: 'Hello' })
await usePut('/posts/1', { title: 'New title' })
```

They add `BASE_URL` and the login token, and show a toast if the request fails. To show a loading state, use `useFetchState('/posts/1').value.isWorking`.

### Toasts

```ts
useToast().show('Saved')
useToastExtended('error').show('Something went wrong')
```

More examples are in `app/pages/toasts.vue`.

### Modals

```ts
const modal = useModal('MyModal')

modal.show('MyModal')
modal.hide()
modal.hideAll()
```

Copy `SampleModalA.vue` to make a new one.

### Protect a page

```ts
definePageMeta({ middleware: ['auth'] })
```

This controls what visitors see. Your API must still check the login token itself.

## API

| Address | Used by |
| --- | --- |
| `POST /auth/login` | Login. Must return `user` and `access_token` |
| `POST /auth/logout` | Logout |
| `GET /posts` | Home |
| `GET /posts/all` | Table and Secret |
| `GET /posts/:slug` | Single mockup page |
| `GET /analytics/posts` | Numbers above the table |
| `POST /posts/status` | Status menu in the table. Placeholder address, change it to yours |

## Settings

| Name | What it does |
| --- | --- |
| `BASE_URL` | Address of your API |
| `APP_ENV` | `local`, `staging` or `production` |
| `MAIN_NUXT_PORT`, `STAG_NUXT_PORT` | Ports for PM2 |

**Set `APP_ENV` to `production` when you build the live site.** It defaults to `local`, which hides the site from Google. Both values are read when you build, so build again after changing them.

## Versions

| Package | Before | Now |
| --- | --- | --- |
| Nuxt | 3.12 | 4.7 |
| Tailwind CSS | 3 | 4 |
| daisyUI | 4.9 | 5.8 |
| ESLint | 8 | 10 |
| TypeScript | 5.4 | 6.0 |
| Node.js | 16 or 20 (the files disagreed) | 24 |

TypeScript stays on 6.0 because the ESLint tools don't support version 7 yet.

## What changed from boilerplate-main

**Moved or replaced**

- The app code is in `app/`, which is the Nuxt 4 layout
- Tailwind and daisyUI settings moved from `tailwind.config.ts` to `app/assets/css/tailwind/`
- pnpm settings moved from `.npmrc` to `pnpm-workspace.yaml`
- `nuxt-lodash` is no longer maintained, so `nuxt.config.ts` does its job. The `lodash...` names are the same
- `env.example` is now `.env.example`, and `ecosystem.config.js` is now `ecosystem.config.cjs`

**Fixed**

- The app crashed when `APP_ENV` was missing
- `utils/string.ts` had a missing bracket
- `useGet` and `usePost` now work from buttons and forms in Nuxt 4, where the old way sent some requests twice
- Images without a Cloudinary transform were downloaded twice
- The Lato font link asked for weights that Lato doesn't have
- `useOnline` was called in the wrong place on the table page

**Removed**

- `utils/download.ts`. It came from another project and relied on files that aren't here
- A duplicate copy of the GitHub workflow

## If something goes wrong

| Problem | Try |
| --- | --- |
| `pnpm` is not recognised | Run `npm install -g pnpm`, then open a new terminal |
| "Unsupported engine" | Run `node -v`. If it's below 24.15, install the latest Node.js 24 |
| "Failed to fetch" toast | Check `BASE_URL` in `.env`, then restart `pnpm dev` |
| Odd errors after an update | Delete `node_modules` and `.nuxt`, then run `pnpm install` |
