import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export const blogTitle = "OwlFoundry Blog";
export const blogDescription =
  "Engineering notes, design decisions, and release write-ups from OwlFoundry.";

const dateFormat = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export async function publishedPosts() {
  return (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) =>
      Number(b.data.pubDate) - Number(a.data.pubDate) ||
      a.id.localeCompare(b.id),
  );
}

export function postPath(post: BlogPost) {
  return `/blog/${encodeURIComponent(post.id)}/`;
}

export function formatDate(date: Date) {
  return dateFormat.format(date);
}

export function readingTime(body = "") {
  return `${Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220))} min read`;
}
