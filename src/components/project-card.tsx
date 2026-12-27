import Link from "next/link";
import { ProjectScreen } from "@/components/project-screen";
import { ProjectSignature } from "@/components/project-signature";
import { projectLook, siteName, type Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const screen = project.screens?.[0];

  return (
    <Link
      href={`/work/${project.slug}`}
      style={projectLook(project)}
      className="group flex flex-col overflow-hidden rounded-2xl bg-(--ground) text-(--ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm">{project.summary}</p>
        <p className="mt-auto pt-4 text-sm">
          {project.liveUrl ? (
            <span className="font-semibold">{siteName(project.liveUrl)}</span>
          ) : null}
          <span className={project.liveUrl ? "mt-1 block" : ""}>
            {project.status}
            {project.year ? `, ${project.year}` : ""}
          </span>
        </p>
      </div>
      {/* The picture hangs off the bottom edge and comes up a little on hover. */}
      <div
        aria-hidden="true"
        className="h-56 overflow-hidden px-6 transition-transform duration-300 motion-safe:translate-y-3 motion-safe:group-hover:translate-y-0"
      >
        {screen ? (
          <ProjectScreen
            screen={screen}
            sizes="(min-width: 1024px) 336px, (min-width: 640px) 50vw, 100vw"
            className={screen.kind === "phone" ? "mx-auto w-3/5" : "w-full"}
          />
        ) : (
          <div className="mx-auto max-w-64 pt-1">
            <ProjectSignature slug={project.slug} />
          </div>
        )}
      </div>
    </Link>
  );
}
