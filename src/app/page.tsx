import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { FeaturedWork } from "@/components/featured-work";
import { LatestPosts } from "@/components/latest-posts";
import { Offers } from "@/components/offers";
import { Process } from "@/components/process";
import { Proof } from "@/components/proof";
import { CtaBand } from "@/components/cta-band";
import { contactEmail, socials } from "@/content/contact";
import { SITE_ORIGIN } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nathanael Mutua",
  alternateName: "nxthxnael",
  url: SITE_ORIGIN,
  image: `${SITE_ORIGIN}/opengraph-image.png`,
  jobTitle: "Software Engineer",
  email: `mailto:${contactEmail}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Murang'a University of Technology",
  },
  sameAs: socials.map((social) => social.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escapes "<" so no string in the data can close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Offers />
      <FeaturedWork />
      <Proof />
      <Process />
      <LatestPosts />
      <CtaBand />
    </>
  );
}
