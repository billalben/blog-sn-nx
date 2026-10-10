import type { SanityImageObject } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

export type BlogImage = SanityImageObject & { alt?: string | null };

export type ContentImage = SanityImageObject & {
  _key?: string;
  alt?: string | null;
};

export interface ContentCode {
  _type: "code";
  _key?: string;
  code: string;
  language?: string;
}

export type ContentBlock = PortableTextBlock | ContentImage | ContentCode;

export interface SimpleBlogCard {
  title: string;
  smallDescription: string;
  currentSlug: string;
  titleImage: BlogImage | null;
  publishedAt: string;
}

export interface FullBlog {
  currentSlug: string;
  title: string;
  smallDescription: string;
  content: ContentBlock[];
  titleImage: BlogImage | null;
  publishedAt: string;
}
