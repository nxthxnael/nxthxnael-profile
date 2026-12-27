import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description:
    "Client websites, products and tools by Nathanael Mutua, from a Nairobi security company to a guide for Kenyan voters.",
};

export default function WorkPage() {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Selected projects."
        description="Client sites, products I'm building, and tools. Each page says what the project is, what I did, and how finished it is."
      />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {more.length > 0 ? (
          <div className="mx-auto mt-16 max-w-6xl">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              More projects
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
