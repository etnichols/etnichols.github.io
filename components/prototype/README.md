# PROTOTYPE: throwaway, do not merge

**Question:** what should a simpler, cleaner etnichols.com look like in Google Sans?

Three variants of every page, switchable via `?variant=`, on the existing routes
(home, blog, post, tag, projects, about):

- `?variant=A` **One list**: a single column; the home page is the whole site
- `?variant=B` **Side rail**: name, navigation and table of contents stay put; reading comes first
- `?variant=C` **Showcase**: big type and project screenshots come first
- `?variant=current`: today's design, for comparison

Run `pnpm install && pnpm dev`, open http://localhost:3000/?variant=A, and use the bar at
the bottom (or the left and right arrow keys) to switch.

The switcher and variants are off on the production Vercel deployment (`PROTOTYPE` in
`next.config.js`). When one wins, rewrite it into the real components and delete this folder.
