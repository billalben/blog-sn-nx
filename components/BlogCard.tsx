import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/date";
import { imageUrl } from "@/lib/sanity";
import type { SimpleBlogCard } from "@/lib/types";

export default function BlogCard({ post }: { post: SimpleBlogCard }) {
  return (
    <Card>
      <img
        src={imageUrl(post.titleImage, 500, 500)}
        alt={post.titleImage?.alt ?? post.title}
        width={500}
        height={500}
        className="mx-auto h-50 w-full rounded-t-lg object-cover"
      />

      <CardContent className="mt-5">
        <h3 className="line-clamp-2 text-lg font-bold" title={post.title}>
          {post.title}
        </h3>
        <p
          className="mt-2 line-clamp-3 text-sm text-gray-600 dark:text-gray-300"
          title={post.smallDescription}
        >
          {post.smallDescription}
        </p>
        <p className="mt-2 text-right text-xs font-semibold text-gray-600 dark:text-gray-300">
          {formatDate(post.publishedAt, "MMM D, YYYY")}
        </p>
        <Button
          className="mt-7 w-full"
          render={<Link href={`/blog/${post.currentSlug}`} />}
          nativeButton={false}
        >
          Read More
        </Button>
      </CardContent>
    </Card>
  );
}