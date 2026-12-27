import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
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
  const products = projects.filter((project) => project.product);
  const others = projects.filter(
    (project) => !project.featured && !project.product,
  );

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Selected projects."
        description="Client sites, products I'm building, and practice. Each page says what the project is, what I did, and how finished it is."
      />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <h2 className="mt-20 text-3xl font-semibold tracking-tight sm:text-4xl">
            Products I&apos;m building
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Tools of my own, each started from a problem I kept seeing. They
            show how I&apos;d build yours.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
            <Link
              href="/contact?topic=web-app"
              className="group flex min-h-64 flex-col justify-between rounded-2xl border-2 border-dashed border-accent! p-6 transition-colors hover:bg-accent/5"
            >
              <span className="text-balance text-2xl font-semibold tracking-tight">
                This space is for yours. What should it do?
              </span>
              <span className="font-medium text-accent group-hover:underline">
                Talk through an idea
              </span>
            </Link>
          </div>

          <h2 className="mt-20 text-3xl font-semibold tracking-tight sm:text-4xl">
            Concepts and practice
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {others.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
