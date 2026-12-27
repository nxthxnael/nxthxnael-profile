import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LockIcon } from "@/components/lock-icon";
import { getNextProject, getProjectBySlug, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const meta = [project.year, project.role].filter(Boolean).join(" · ");
  const next = getNextProject(project);

  return (
    <>
      <section className="border-b border-border bg-grid px-6 py-16 sm:py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          <Link
            href="/work"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← All work
          </Link>
          <h1 className="text-glow-gradient text-3xl font-semibold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          {meta ? <p className="text-sm text-muted-foreground">{meta}</p> : null}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs text-card-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          {project.liveUrl || project.repoUrl || project.clientArea ? (
            <div className="flex flex-wrap gap-4 pt-1 text-sm">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent transition-opacity hover:opacity-80"
                >
                  Live site →
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent transition-opacity hover:opacity-80"
                >
                  Source on GitHub →
                </a>
              ) : null}
              {project.clientArea ? (
                <Link
                  href={`/work/${project.slug}/client`}
                  className="inline-flex items-center gap-1.5 text-accent transition-opacity hover:opacity-80"
                >
                  <LockIcon className="h-3.5 w-3.5" />
                  Client access →
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {(project.overview ?? [project.summary]).map((paragraph) => (
            <p key={paragraph} className="text-sm text-muted-foreground sm:text-base">
              {paragraph}
            </p>
          ))}

          {project.highlights?.length ? (
            <div className="mt-6">
              <h2 className="text-lg font-semibold tracking-tight">Highlights</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm text-muted-foreground sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <Link
            href={`/work/${next.slug}`}
            className="group mt-10 flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          >
            <span>
              <span className="block text-xs text-muted-foreground">Next project</span>
              <span className="mt-1 block font-medium text-card-foreground">
                {next.title}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="text-accent transition-transform motion-safe:group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
