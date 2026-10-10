import { createClient } from "next-sanity";
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { env } from "@/lib/env";

export const client = createClient({
  apiVersion: "2026-10-10",
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  useCdn: false,
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export const PLACEHOLDER_IMAGE = "/placeholder.svg";

export function imageUrl(
  source: SanityImageSource | null | undefined,
  width: number,
  height?: number,
) {
  if (!source) {
    return PLACEHOLDER_IMAGE;
  }

  const image = urlFor(source).width(width);
  return (height === undefined ? image : image.height(height)).url();
}
