# cyrano-web

The landing page and the docs of [Cyrano](https://github.com/manelgdume/cyrano-desktop), the desktop app for running several coding agents at once. Next.js and Tailwind.

```
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
pnpm captures  # after changing a capture
```

- `app/page.tsx`: the landing, section by section.
- `app/site.ts`: the addresses of the site, the repository and the download.
- `app/download/route.ts`: what the download buttons open, which is the installer for the system of the visitor.
- `app/layout.tsx`: what search engines and the previews of links say, with `app/opengraph-image.png` as the picture. `app/sitemap.ts` lists the pages.
- `app/globals.css`: colors (the app's dark theme), type and animations.
- `app/_components/frame.tsx`: what goes around the page: header and footer.
- `app/_components/stars.tsx`: the stars over the Moon, which turn on and off.
- `app/_components/faq.tsx`: questions and answers.
- `app/docs`: the docs, a folder with a `page.mdx` for each page. To add one, copy another and put its folder in the list of `_lib/pages.ts`, which is the sidebar. The headings make the contents of the page and the search.
- `app/docs/_images`: captures of the real app with sample data, at twice the size they are shown. The pages use the `.avif` that `pnpm captures` makes from each `.png`.
- `mdx-components.tsx`: how the text of the docs looks, and what a page can use: `Lead`, `Callout`, `Keys`, `Shortcut` and `Shot`.
- `app/_images`: `app-*` are captures of the real app with sample data, one for each size of screen, and `pnpm captures` makes the `.avif` files of each one. `moon*.png`, `edge.png` and the six drawings of the features (`roses`, `camp`, `seal`, `sword`, `voyage` and `hats`) have few, large pixels: enlarge them by whole numbers.

## License

[MIT](LICENSE)
