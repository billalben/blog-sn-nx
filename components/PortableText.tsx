import {
  PortableText as PortableTextReact,
  type PortableTextComponents,
} from "@portabletext/react";
import { imageUrl } from "@/lib/sanity";
import type { ContentBlock } from "@/lib/types";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => (
      <img
        src={imageUrl(value, 1200)}
        alt={typeof value.alt === "string" ? value.alt : ""}
        className="mx-auto my-6 rounded-lg border"
      />
    ),
    code: ({ value }) => (
      <pre className="my-6 overflow-x-auto rounded-lg bg-muted p-4 text-sm">
        <code>{value.code}</code>
      </pre>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      const isExternal = /^https?:\/\//.test(href);

      return (
        <a
          href={href}
          className="font-medium text-primary underline underline-offset-4"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer noopener" : undefined}
        >
          {children}
        </a>
      );
    },
  },
};

export default function PortableText({ value }: { value: ContentBlock[] }) {
  return <PortableTextReact value={value} components={components} />;
}
