import { cache } from "react";
import { client } from "@/lib/sanity";
import { groq } from "next-sanity";
import type { FullBlog, SimpleBlogCard } from "@/lib/types";

export const BLOG_TAG = "blog";

const REVALIDATE_SECONDS = 600;

const fetchOptions = {
  next: { revalidate: REVALIDATE_SECONDS, tags: [BLOG_TAG] },
};

const blogPostsQuery = groq`*[_type == "blog"] | order(coalesce(publishedAt, _createdAt) desc) {
  title,
  smallDescription,
  "currentSlug": slug.current,
  titleImage,
  "publishedAt": coalesce(publishedAt, _createdAt)
}`;

const blogBySlugQuery = groq`*[_type == "blog" && slug.current == $slug] {
  "currentSlug": slug.current,
  title,
  smallDescription,
  content,
  titleImage,
  "publishedAt": coalesce(publishedAt, _createdAt)
}[0]`;

const blogSlugsQuery = groq`*[_type == "blog" && defined(slug.current)] {
  "slug": slug.current
}`;

export async function getAllPosts(): Promise<SimpleBlogCard[]> {
  return client.fetch<SimpleBlogCard[]>(blogPostsQuery, {}, fetchOptions);
}

export const getPostBySlug = cache(
  async (slug: string): Promise<FullBlog | null> =>
    client.fetch<FullBlog | null>(blogBySlugQuery, { slug }, fetchOptions),
);

export async function getAllSlugs(): Promise<{ slug: string }[]> {
  return client.fetch<{ slug: string }[]>(blogSlugsQuery, {}, fetchOptions);
}
