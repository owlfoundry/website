import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import {
  blogDescription,
  blogTitle,
  postPath,
  publishedPosts,
} from "../lib/blog";

export const GET: APIRoute = async ({ site, url }) =>
  rss({
    title: blogTitle,
    description: blogDescription,
    site: new URL("/blog/", site ?? url),
    customData: "<language>en</language>",
    items: (await publishedPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: postPath(post),
    })),
  });
