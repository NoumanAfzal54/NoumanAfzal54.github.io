# Portfolio — Muhammad Nouman Afzal

A static site in plain HTML, CSS and JS. There is no build step and nothing to install.

```
index.html          page structure
css/style.css       all styling (colors and fonts are at the top)
js/data.js          ALL content: projects, models, jobs, skills  <- edit this
js/main.js          rendering and scroll effects
assets/             résumé PDF (add images here)
```

## Edit content
Open `js/data.js`:
- **Add a project:** copy one `{ ... }` block in `PROJECTS` and change its fields. `category` is `ai`, `backend` or `mobile`.
- **Add a Hugging Face model link:** set `href` on an entry in `MODELS`, e.g.
  `href: "https://huggingface.co/<you>/depression-detector"`. The row then shows a **Download** link.
- **Show your Hugging Face profile in Contact:** set `SITE.huggingface`.

## Preview locally
```
python -m http.server 5500
```
Then open http://localhost:5500

## Host free, permanently: GitHub Pages
1. Create a new **public** repo on GitHub named exactly `NoumanAfzal54.github.io`.
2. In this folder:
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/NoumanAfzal54/NoumanAfzal54.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to repo **Settings → Pages**. Under **Source**, pick *Deploy from a branch*, then `main` and `/ (root)`, and save.
4. About a minute later the site is live at **https://noumanafzal54.github.io**.

When you change a CSS or JS file, raise the `?v=` number on its link in `index.html` by one. That makes browsers load the new file instead of an old cached copy.

To update the site, edit files, then run `git add . && git commit -m "update" && git push`.

**Alternatives (also free):** Cloudflare Pages or Netlify. Connect the same GitHub repo and leave the build command empty.
**Custom domain (optional, about $10/year):** buy one, e.g. `nouman.dev`, and add it under Settings → Pages → Custom domain.

## Hosting model weights
Large `.h5`/`.pt` files don't belong in this repo, because GitHub limits file size. Upload them to Hugging Face, which is free:
huggingface.co → New model → upload the weights plus a short model card, then paste the link into `MODELS` in `js/data.js`.
