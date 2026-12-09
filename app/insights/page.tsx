import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PostCard } from "@/components/sections/post-card";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { getAllPosts, postCategories } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical articles on software development, AI, business automation, digital transformation and technology for growing businesses.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const posts = await getAllPosts();

  return (
    <>
      <Section tone="navy" aria-labelledby="insights-heading">
        <SectionHeading
          as="h1"
          id="insights-heading"
          tone="navy"
          align="left"
          eyebrow="Insights"
          title="Practical thinking on technology and growth"
          description="Articles on software, AI, automation and digital products for businesses and organisations."
        />
      </Section>

      <Section aria-labelledby="articles-heading">
        <h2 id="articles-heading" className="sr-only">
          Articles
        </h2>
        {posts.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(({ Content: _content, ...post }) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-slate-dark">
            New articles are on the way. In the meantime, explore our services
            or get in touch.
          </p>
        )}

        <div className="mt-14 border-t border-border pt-8">
          <h3 className="text-base font-semibold text-navy">
            Topics we write about
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {postCategories.map((c) => (
              <li
                key={c}
                className="rounded-full border border-border bg-cloud px-3 py-1.5 text-sm text-slate-dark"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
