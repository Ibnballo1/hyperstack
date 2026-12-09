import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props: ComponentProps<"h2">) => (
      <h2
        className="mt-12 text-2xl font-bold text-navy sm:text-3xl"
        {...props}
      />
    ),
    h3: (props: ComponentProps<"h3">) => (
      <h3 className="mt-8 text-xl font-semibold text-navy" {...props} />
    ),
    p: (props: ComponentProps<"p">) => (
      <p
        className="mt-5 text-base leading-relaxed text-slate-dark sm:text-lg"
        {...props}
      />
    ),
    ul: (props: ComponentProps<"ul">) => (
      <ul
        className="mt-5 list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-dark sm:text-lg"
        {...props}
      />
    ),
    ol: (props: ComponentProps<"ol">) => (
      <ol
        className="mt-5 list-decimal space-y-2 pl-6 text-base leading-relaxed text-slate-dark sm:text-lg"
        {...props}
      />
    ),
    strong: (props: ComponentProps<"strong">) => (
      <strong className="font-semibold text-navy" {...props} />
    ),
    blockquote: (props: ComponentProps<"blockquote">) => (
      <blockquote
        className="mt-6 border-l-4 border-electric pl-5 text-lg italic text-slate-dark"
        {...props}
      />
    ),
    a: ({ href = "", children, ...rest }: ComponentProps<"a">) => {
      const className =
        "font-medium text-electric underline underline-offset-2 hover:no-underline";
      if (href.startsWith("/") || href.startsWith("#")) {
        return (
          <Link href={href} className={className}>
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          {...rest}
        >
          {children}
        </a>
      );
    },
    ...components,
  };
}
