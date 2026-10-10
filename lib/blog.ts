import { cache } from "react";
import { defineQuery } from "next-sanity";
import { client } from "@/lib/sanity";
import { BLOG_TAG, REVALIDATE_SECONDS } from "@/lib/constants";

const fetchOptions = {
  next: { revalidate: REVALIDATE_SECONDS, tags: [BLOG_TAG] },
};

const blogPostsQuery =
  defineQuery(`*[_type == "blog"] | order(coalesce(publishedAt, _createdAt) desc) {
  title,
  smallDescription,
  "slug": slug.current,
  titleImage,
  "publishedAt": coalesce(publishedAt, _createdAt)
}`);

const blogBySlugQuery =
  defineQuery(`*[_type == "blog" && slug.current == $slug] {
  "slug": slug.current,
  title,
  smallDescription,
  content,
  titleImage,
  "publishedAt": coalesce(publishedAt, _createdAt)
}[0]`);

const blogSlugsQuery =
  defineQuery(`*[_type == "blog" && defined(slug.current)] {
  "slug": slug.current
}`);

export async function getAllPosts() {
  return client.fetch(blogPostsQuery, {}, fetchOptions);
}

export const getPostBySlug = cache(async (slug: string) =>
  client.fetch(blogBySlugQuery, { slug }, fetchOptions),
);

export async function getAllSlugs() {
  return client.fetch(blogSlugsQuery, {}, fetchOptions);
}
