import Link from "next/link";
import { contactEmail, whatsapp } from "@/content/contact";

/** The same ask at the end of every page that could lead to work. */
export function CtaBand({
  title = "Tell me what you're trying to build.",
}: {
  title?: string;
}) {
  return (
    <section className="bg-[#0b0d2a] px-6 py-20 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8">
        <div>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-[#b9bfdc]">
            Or email{" "}
            <a
              href={`mailto:${contactEmail}`}
              className="text-white underline underline-offset-4"
            >
              {contactEmail}
            </a>{" "}
            or{" "}
            <a
              href={whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className="text-white underline underline-offset-4"
            >
              message me on WhatsApp
            </a>
          </p>
        </div>
        <Link
          href="/contact"
          className="flex h-12 items-center rounded-full bg-white px-7 font-medium text-[#0b1020] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Start a project
        </Link>
      </div>
    </section>
  );
}
