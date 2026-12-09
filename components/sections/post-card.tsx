import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate, type PostSummary } from "@/lib/posts";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-electric/40 hover:shadow-lg focus-within:border-electric/40">
      <p className="text-sm font-semibold text-electric">{post.category}</p>
      <h3 className="mt-3 text-lg font-semibold leading-snug text-navy">
        {post.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-dark">
        {post.description}
      </p>
      <p className="mt-5 text-xs text-slate-dark">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        {" · "}
        {post.readingMinutes} min read
      </p>
      <Link
        href={`/insights/${post.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
      >
        Read article
        <span className="sr-only">: {post.title}</span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}
