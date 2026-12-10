import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { Section } from "@/components/sections/section";
import { formatPostDate, getAllPosts, getPost } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { ogImage } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: [ogImage],
    },
  };
}

export default async function PostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { Content } = post;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    mainEntityOfPage: `${siteConfig.url}/insights/${post.slug}`,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <Section tone="navy" aria-labelledby="post-heading">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/insights"
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All articles
          </Link>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan">
            {post.category}
          </p>
          <h1
            id="post-heading"
            className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
          >
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {post.description}
          </p>
          <p className="mt-5 text-sm text-slate-400">
            By {siteConfig.shortName} ·{" "}
            <time dateTime={post.date}>{formatPostDate(post.date)}</time> ·{" "}
            {post.readingMinutes} min read
          </p>
        </div>
      </Section>

      <Section>
        <article className="mx-auto max-w-3xl pb-4 [&>*:first-child]:mt-0">
          <Content />
        </article>
      </Section>

      <CtaBand
        title="Want to put this into practice?"
        description="Tell us about your project and we'll help you plan the right next step."
      />
    </>
  );
}
