import Link from "next/link";
import { reviews } from "@/content/reviews";

// Each result links to the post that tells the story behind it.
const results = [
  {
    result: "Third of 20 teams",
    where: "with BizSawa at the KarU Start-Up Expo",
    href: "/blog/bizsawa-karu-startup-expo",
  },
  {
    result: "GITEX 2026 contender",
    where: "showing BizSawa in Nairobi",
    href: "/blog/demoing-bizsawa-stri-week-gitex",
  },
  {
    result: "Star Performer, twice",
    where: "in Excelerate's Flutter internship",
    href: "/blog/flutter-internship-star-performer",
  },
];

export function Proof() {
  return (
    <section className="border-t px-6 py-20">
      <div className="mx-auto max-w-6xl">
        {reviews.length > 0 ? (
          <div className="mb-16">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              What clients say
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {reviews.map((review) => (
                <figure key={review.name}>
                  <blockquote className="text-pretty text-xl leading-relaxed">
                    {review.quote}
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-muted-foreground">
                    {review.href ? (
                      <a
                        href={review.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent hover:underline"
                      >
                        {review.name}
                      </a>
                    ) : (
                      review.name
                    )}
                    , {review.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}

        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Who you&apos;d be working with
            </h2>
            <p className="mt-5 text-pretty text-muted-foreground">
              One person, from the first sketch to the live site. I graduated in
              software engineering this year, work on SAP at NCBA Group by day,
              and build products of my own.
            </p>
            <Link
              href="/about"
              className="mt-4 inline-block font-medium text-accent hover:underline"
            >
              More about me
            </Link>
          </div>
          <ul className="border-t">
            {results.map((item) => (
              <li key={item.href} className="border-b">
                <Link href={item.href} className="group block py-5">
                  <span className="text-xl font-semibold tracking-tight group-hover:text-accent sm:text-2xl">
                    {item.result}
                  </span>
                  <span className="mt-1 block text-muted-foreground">
                    {item.where}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
