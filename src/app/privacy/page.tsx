import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { PageHeader } from "@/components/page-header";

/** Bump when content/privacy.mdx changes. */
const lastUpdated = "2026-12-26";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy",
  description:
    "What personal data nxthxnael.dev collects, why, who handles it and your rights under Kenya's Data Protection Act.",
};

export default async function PrivacyPage() {
  const source = fs.readFileSync(
    path.join(process.cwd(), "content", "privacy.mdx"),
    "utf8",
  );
  const { content } = await compileMDX({
    source,
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  });

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy notice."
        description={`How your personal data is handled. Last updated ${new Date(
          lastUpdated,
        ).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}.`}
      />
      <section className="px-6 py-16">
        <article className="prose prose-sm sm:prose-base dark:prose-invert prose-headings:tracking-tight prose-a:text-accent prose-a:no-underline hover:prose-a:underline mx-auto max-w-3xl">
          {content}
        </article>
      </section>
    </>
  );
}
