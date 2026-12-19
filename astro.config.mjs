import { defineConfig } from "astro/config";

import contrast from "contrast-astro";

export default defineConfig({
  site: "https://niklasbuschmann.github.io",
  srcDir: ".",
  integrations: [contrast({
    title: "Niklas Buschmann",
    author: "Niklas Buschmann",
    description: "Writing on mathematics, statistics, physics, and finance.",
    style: "frame",
    navigation: [],
    external: [
      { title: "Toggle color scheme", action: "toggle" },
      { title: "GitHub", icon: "github", url: "https://github.com/niklasbuschmann/" },
      { title: "Feed", icon: "rss", url: "/feed.xml" },
      { title: "Search posts", action: "search" }
    ]
  })],
});