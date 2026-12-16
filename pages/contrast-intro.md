---
title: "Contrast theme"
layout: "contrast-astro/Page.astro"
description: Create a markdown based blog with the Contrast theme for Jekyll, Hugo, Astro, Zola or Hexo.
---

![The Contrast homepage ](/contrast.png)

[Contrast](https://github.com/niklasbuschmann/contrast) is a minimal blog theme with automatic light and dark mode detection, KaTeX support, full-text search and RSS feeds. You can try the [live demo](https://niklasbuschmann.github.io/contrast/) or run it locally.

Choose one of the five versions below. Each example uses [Git](https://git-scm.com/downloads) for the installation.

## Publish to GitHub Pages

1. Fork the [demo repository](https://github.com/niklasbuschmann/contrast-astro-demo).
2. Under **Settings → Pages**, select **GitHub Actions** as the source.
3. Enable workflows under **Actions** and run the deployment workflow.

Your blog will be available at `https://USERNAME.github.io/REPOSITORY/`.

## Run locally

### Astro

Install [Node.js 24](https://nodejs.org/en/download) and run:

```sh
git clone https://github.com/niklasbuschmann/contrast-astro-demo.git blog
cd blog
npm install
npm run dev
```

Open [localhost:4321](http://localhost:4321/) and edit `posts/welcome.md`.

### Jekyll

Install [Ruby 3.4](https://www.ruby-lang.org/en/documentation/installation/) with its development tools. The `bundle add` command installs the blog’s dependencies. Then run:

```sh
git clone https://github.com/niklasbuschmann/contrast.git blog
cd blog
gem install bundler jekyll jekyll-feed
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000/) and edit `_posts/2017-03-01-welcome-to-jekyll.md`.

### Zola

Install [Zola](https://www.getzola.org/documentation/getting-started/installation/) and run:

```sh
git clone https://github.com/niklasbuschmann/contrast-zola.git blog
cd blog
zola serve
```

Open [localhost:1111](http://localhost:1111/) and edit `content/2017-03-01-welcome-to-zola.md`.

### Hexo

Install [Node.js 24](https://nodejs.org/en/download) and run:

```sh
git clone https://github.com/niklasbuschmann/contrast-hexo-demo.git blog
cd blog
npm ci
npm run dev
```

Open [localhost:4000/contrast-hexo-demo/](http://localhost:4000/contrast-hexo-demo/) and edit `source/_posts/welcome.md`.

### Hugo

Install [Hugo](https://gohugo.io/installation/) and run:

```sh
hugo new site blog --format yaml
cd blog
git clone https://github.com/niklasbuschmann/contrast-hugo.git themes/contrast
echo 'theme: contrast' >> hugo.yaml
hugo new content posts/hello.md
echo 'Hello, world!' >> content/posts/hello.md
hugo server --buildDrafts
```

Open [localhost:1313](http://localhost:1313/). When the post is ready, change `draft: true` to `draft: false` in `content/posts/hello.md`.
