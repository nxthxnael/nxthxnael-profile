import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { LockIcon } from "@/components/lock-icon";
import { ProjectScreen } from "@/components/project-screen";
import {
  ProjectSignature,
  wideSignatures,
} from "@/components/project-signature";
import {
  getNextProject,
  getProjectBySlug,
  projectLook,
  projects,
  siteName,
} from "@/content/projects";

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

const actionClass =
  "inline-flex items-center gap-2 rounded-full border border-current! px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const next = getNextProject(project);
  const wide = wideSignatures.has(slug);
  const facts = [
    ["Role", project.role],
    ["Year", project.year],
    ["Status", project.status],
    ["Built with", project.tags.join(", ")],
  ].filter(([, value]) => value);

  return (
    <>
      <section
        style={projectLook(project)}
        className="overflow-hidden bg-(--ground) px-6 pb-16 pt-8 text-(--ink) sm:pb-24"
      >
        <div className="mx-auto max-w-6xl">
          <Link
            href="/work"
            className="text-sm underline-offset-4 hover:underline"
          >
            ← All work
          </Link>
          <div
            className={
              wide
                ? "mt-10 grid gap-14"
                : "mt-10 grid items-center gap-14 lg:grid-cols-2"
            }
          >
            <div>
              <h1 className="text-balance text-5xl font-semibold leading-none tracking-tight sm:text-7xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg sm:text-xl">
                {project.summary}
              </p>
              {project.liveUrl || project.repoUrl || project.clientArea ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={actionClass}
                    >
                      Visit {siteName(project.liveUrl)}
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={actionClass}
                    >
                      Source on GitHub
                    </a>
                  ) : null}
                  {project.clientArea ? (
                    <Link
                      href={`/work/${project.slug}/client`}
                      className={actionClass}
                    >
                      <LockIcon className="h-3.5 w-3.5" />
                      Client access
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>
            <ProjectSignature slug={slug} />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[3fr_2fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            {project.overview.map((paragraph) => (
              <p
                key={paragraph}
                className="text-pretty text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
            {project.highlights ? (
              <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-muted-foreground marker:text-accent">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="text-sm">
            <dl>
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[6rem_1fr] gap-4 border-t border-border py-3"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              {project.team ? (
                <div className="grid grid-cols-[6rem_1fr] gap-4 border-t border-border py-3">
                  <dt className="text-muted-foreground">Team</dt>
                  <dd>
                    <ul className="flex flex-col gap-1.5">
                      {project.team.map((person) => (
                        <li key={person.href}>
                          <a
                            href={person.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-accent underline-offset-4 hover:underline"
                          >
                            {person.name}
                          </a>
                        </li>
                      ))}
                      <li>Nathanael Mutua</li>
                    </ul>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </section>

      {project.screens ? (
        <section
          style={projectLook(project)}
          className="bg-(--ground) px-6 py-16 text-(--ink) sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-6 items-center gap-6 sm:gap-10">
            {project.screens.map((screen, i) => (
              <ProjectScreen
                key={screen.src}
                screen={screen}
                className={`screen-rise ${screenSpan(project.screens!, i)}`}
              />
            ))}
          </div>
          {project.screensNote ? (
            <p className="mx-auto mt-8 max-w-6xl text-sm">
              {project.screensNote}
            </p>
          ) : null}
        </section>
      ) : null}

      <CtaBand title="Need something like this?" />

      <Link
        href={`/work/${next.slug}`}
        style={projectLook(next)}
        className="group block bg-(--ground) px-6 py-14 text-(--ink) focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-current"
      >
        <span className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <span>
            <span className="block text-sm">Next project</span>
            <span className="mt-1 block text-3xl font-semibold tracking-tight sm:text-5xl">
              {next.title}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-3xl transition-transform motion-safe:group-hover:translate-x-2 sm:text-5xl"
          >
            →
          </span>
        </span>
      </Link>
    </>
  );
}

/** Columns out of six: phones share a row or sit beside a desktop screen, and a lone desktop screen fills it. */
function screenSpan(screens: { kind: "desktop" | "phone" }[], i: number) {
  if (screens.every((screen) => screen.kind === "phone"))
    return "col-span-3 sm:col-span-2";
  const besidePhone = screens[1]?.kind === "phone" && i < 2;
  if (screens[i].kind === "phone")
    return "col-span-6 mx-auto w-3/5 sm:col-span-2 sm:w-full";
  return besidePhone ? "col-span-6 sm:col-span-4" : "col-span-6";
}
