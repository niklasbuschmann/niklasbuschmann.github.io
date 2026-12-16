import { posts } from "contrast-astro/posts";
import { fromHtml } from "hast-util-from-html";
import { toText } from "hast-util-to-text";
import { visit } from "unist-util-visit";

// Index the text of each formula once. Keep the original KaTeX markup in posts and feeds.
function searchText({ html, text, hasMath }) {
  if (!hasMath) return text;
  const tree = fromHtml(html, { fragment: true });
  visit(tree, "element", node => {
    if (node.tagName === "annotation" || node.properties.className?.includes("katex-html"))
      node.children = [];
  });
  return toText(tree).replace(/\s+/g, " ").trim();
}

const escape = text => text.replace(/&(?=#|\w+;)/g, "&amp;").replaceAll("<", "&lt;");

export async function GET() {
  return Response.json((await posts()).map(post => ({
    title: escape(post.title), content: escape(searchText(post)), date: post.date,
    categories: post.categories, tags: post.tags, url: new URL(post.permalink).pathname
  })));
}
