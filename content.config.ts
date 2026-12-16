import { blogCollection } from "contrast-astro/collection";

export const collections = {
  blog: blogCollection({base: "./content"}),
};
