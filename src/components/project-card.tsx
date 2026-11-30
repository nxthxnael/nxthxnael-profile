import Link from "next/link";
import type { Project } from "@/content/projects";

const MAX_TAGS = 3;

export function ProjectCard({ project }: { project: Project }) {
  const shown = project.tags.slice(0, MAX_TAGS);
  const hidden = project.tags.length - shown.length;
  const meta = [project.year, project.role].filter(Boolean).join(" · ");

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
    >
      <div className="relative flex h-24 items-end justify-between bg-gradient-to-br from-accent/25 via-accent/10 to-transparent px-6 pb-3">
        <span
          aria-hidden="true"
          className="text-glow-gradient text-3xl font-semibold tracking-tight"
        >
          {monogram(project.title)}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card/80 text-accent">
          <KindIcon kind={project.kind} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-4">
        <h3 className="font-medium text-card-foreground">{project.title}</h3>
        {meta ? <p className="mt-1 text-xs text-muted-foreground">{meta}</p> : null}
        <p className="mt-2 text-sm text-muted-foreground">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {shown.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
          {hidden > 0 ? (
            <span className="rounded-full px-1 py-1 text-xs text-muted-foreground">
              +{hidden}
            </span>
          ) : null}
        </div>
        <span className="mt-auto pt-4 text-sm text-accent">
          View project{" "}
          <span className="inline-block transition-transform motion-safe:group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

/** "BizSawa / FinAI" → "BF", "QRix" → "QR". */
function monogram(title: string) {
  const words = title.split(/[\s/-]+/).filter(Boolean);
  return words.length > 1
    ? (words[0][0] + words[1][0]).toUpperCase()
    : title.slice(0, 2).toUpperCase();
}

function KindIcon({ kind }: { kind: Project["kind"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      {kind === "mobile" ? (
        <>
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <path d="M11 18h2" />
        </>
      ) : kind === "extension" ? (
        <path d="M14 4a2 2 0 1 0-4 0v2H6v4h2a2 2 0 1 1 0 4H6v4h4v-2a2 2 0 1 1 4 0v2h4v-4h-2a2 2 0 1 1 0-4h2V6h-4z" />
      ) : (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
        </>
      )}
    </svg>
  );
}
