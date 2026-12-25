import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { projects } from "@/content/projects";
import { SITE_ORIGIN } from "@/lib/site";

const pages = [
  "",
  "/about",
  "/work",
  "/services",
  "/blog",
  "/contact",
  "/support",
  "/terms",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((page) => ({ url: `${SITE_ORIGIN}${page}` })),
    ...projects.map((project) => ({
      url: `${SITE_ORIGIN}/work/${project.slug}`,
    })),
    ...getAllPosts().map((post) => ({
      url: `${SITE_ORIGIN}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
