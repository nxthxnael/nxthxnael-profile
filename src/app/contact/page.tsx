import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import {
  contactEmail,
  enquiryTopics,
  socials,
  whatsapp,
} from "@/content/contact";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Start a website, web app or design project with Nathanael Mutua in Nairobi, or ask a question.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const { topic } = await searchParams;
  const known = enquiryTopics.find(({ id }) => id === topic)?.id;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start a project."
        description="Tell me what you need. A rough idea is enough to begin with."
      />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-4xl gap-12 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <ContactForm key={known} topic={known} />
            <p className="mt-4 text-xs text-muted-foreground">
              I only use your details to reply. See the{" "}
              <Link href="/privacy" className="text-accent hover:underline">
                privacy notice
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-sm font-medium text-muted-foreground">
                Email
              </h2>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-1 block text-sm text-foreground transition-colors hover:text-accent"
              >
                {contactEmail}
              </a>
            </div>

            <div>
              <h2 className="text-sm font-medium text-muted-foreground">
                WhatsApp
              </h2>
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block text-sm text-foreground transition-colors hover:text-accent"
              >
                {whatsapp.label}
              </a>
            </div>

            <div>
              <h2 className="text-sm font-medium text-muted-foreground">
                Elsewhere
              </h2>
              <ul className="mt-1 flex flex-col gap-1">
                {socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-foreground transition-colors hover:text-accent"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
