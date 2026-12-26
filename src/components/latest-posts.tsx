import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export function LatestPosts() {
  return (
    <section className="border-t px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            From the blog
          </h2>
          <Link
            href="/blog"
            className="shrink-0 font-medium text-accent hover:underline"
          >
            All posts
          </Link>
        </div>
        <ul className="mt-8 grid gap-10 md:grid-cols-3">
          {getAllPosts()
            .slice(0, 3)
            .map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <h3 className="text-balance text-xl font-semibold tracking-tight group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
