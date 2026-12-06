# URAA

Landing page for Uraa, a crew of six. Dark poster layout, no backend, no login.

After this pull request is merged, GitHub Pages publishes the site at https://itzinvi-dev.github.io/Uraaa-gng/

## Edit the crew and the copy

Everything you would want to rewrite is in [`src/content.js`](src/content.js): nicknames, roles, one-line bios, the story, the vibe lines, and the social links. Avatar art is chosen with the `motif` field (`signal`, `plan`, `burst`, `orbit`, `archive`, `moon`).

The footer Instagram button points at the crew's Insta group. Add another real URL in the `socials` array if you want another button.

## Run it

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```
