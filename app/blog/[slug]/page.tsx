import { Metadata } from "next";
import { notFound } from "next/navigation";
import PortableText from "@/components/PortableText";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import { imageUrl } from "@/lib/sanity";
import type { FullBlog } from "@/lib/types";

export const revalidate = 600;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  const titleFromSlug = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  const title = post?.title ?? titleFromSlug;
  const description = post?.smallDescription ?? title;
  const path = `/blog/${slug}`;
  const image = post?.titleImage
    ? imageUrl(post.titleImage, 1200, 630)
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "article",
      url: path,
      title,
      description,
      publishedTime: post?.publishedAt,
      images: image
        ? [{ url: image, alt: post?.titleImage?.alt ?? title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data: FullBlog | null = await getPostBySlug(slug);

  if (!data) {
    notFound();
  }

  return (
    <div className="mt-6 md:mt-8">
      <h1>
        <span className="block text-center text-base font-semibold uppercase tracking-wide text-primary">
          Billal Benz - Blog
        </span>
        <span className="mt-2 block text-center text-3xl font-bold leading-8 tracking-tight sm:text-4xl">
          {data.title}
        </span>
      </h1>

      <img
        src={imageUrl(data.titleImage, 800, 800)}
        width={800}
        height={800}
        alt={data.titleImage?.alt ?? data.title}
        className="mt-6 md:mt-8 rounded-lg border mx-auto"
      />

      <p className="mt-6 md:mt-8 text-center text-gray-600 dark:text-gray-300">
        {formatDate(data.publishedAt, "ddd, MMM D, YYYY h:mm A")}
      </p>

      <div className="prose prose-blue prose-md sm:prose-lg dark:prose-invert prose-li:marker:text-primary prose-a:text-primary my-10">
        <PortableText value={data.content} />
      </div>
    </div>
  );
}
