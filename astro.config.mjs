import { defineConfig } from "astro/config";

import contrast from "contrast-astro";

export default defineConfig({
  site: "https://niklasbuschmann.github.io",
  integrations: [contrast({
    title: "Niklas Buschmann",
    author: "Niklas Buschmann",
    description: "Writing on mathematics, statistics, physics, and finance.",
    navigation: [],
    external: [
      { title: "Toggle color scheme", action: "toggle" },
      { title: "GitHub", icon: "github", url: "https://github.com/niklasbuschmann/" },
      { title: "Feed", icon: "rss", url: "/feed.xml" },
      { title: "Search posts", action: "search" }
    ]
  }), {
    name: "global-css",
    hooks: {
      "astro:config:setup": ({ injectScript }) => injectScript("page-ssr", 'import "/src/global.css"')
    }
  }],
});