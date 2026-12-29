import Link from "next/link";

import { ClockIcon, CalendarIcon } from "@/components/icons";
import { PostCover } from "@/components/post-cover";
import { formatDateKey } from "@/lib/dates";
import { articleHref, tagHref } from "@/lib/routes";
import type { PostSummary } from "@/lib/types";

export function StatusBadge({ status }: { status: PostSummary["status"] }) {
  if (status === "published") return null;
  const label = status === "draft" ? "Borrador" : "Programado";
  return (
    <span className="inline-flex items-center rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 text-[0.7rem] font-bold tracking-wide text-warning uppercase">
      {label}
    </span>
  );
}

interface PostCardProps {
  post: PostSummary;
  headingLevel?: "h2" | "h3";
}

export function PostCard({
  post,
  headingLevel: Heading = "h3",
}: PostCardProps) {
  const href = articleHref(post.slug);

  return (
    <article className="group card flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-accent/50">
      <Link
        href={href}
        className="block overflow-hidden border-b border-line"
        tabIndex={-1}
        aria-hidden="true"
      >
        <PostCover
          variant={post.cover}
          className="transition duration-300 group-hover:scale-[1.025]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {post.tags.map((tag) => (
            <Link key={tag.slug} href={tagHref(tag.slug)} className="chip">
              {tag.name}
            </Link>
          ))}
          <StatusBadge status={post.status} />
        </div>
        <Heading className="font-serif text-2xl leading-[1.15] font-semibold tracking-[-0.015em] text-ink">
          <Link
            href={href}
            className="decoration-accent/50 underline-offset-4 hover:underline"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">
          {post.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarIcon className="size-3.5" />
            <time dateTime={post.date}>
              {formatDateKey(post.date, "short")}
            </time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="size-3.5" />
            {post.readingTime} min de lectura
          </span>
        </div>
      </div>
    </article>
  );
}
