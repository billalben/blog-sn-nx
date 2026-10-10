import type {
  BlogBySlugQueryResult,
  BlogPostsQueryResult,
} from "@/lib/sanity.types";

export type SimpleBlogCard = BlogPostsQueryResult[number];

export type FullBlog = NonNullable<BlogBySlugQueryResult>;

export type ContentBlock = NonNullable<FullBlog["content"]>[number];
