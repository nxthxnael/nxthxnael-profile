import Link from "next/link";
import { formatPrice, getPackageById } from "@/content/services";

const offers = [
  {
    name: "A website",
    detail: "One page or five, live in one to two weeks",
    from: "starter-site",
    href: "/services",
  },
  {
    name: "A shop or web app",
    detail: "Payments, bookings, logins and dashboards",
    from: "custom-build",
    href: "/contact?topic=web-app",
  },
  {
    name: "Care for your site",
    detail: "Hosting, updates, backups and small edits",
    from: "care-plan",
    href: "/services#care",
  },
  {
    name: "Brand and product design",
    detail: "A logo and interface kit, or a design sprint",
    from: "brand-ui-kit",
    href: "/services#design",
  },
  {
    name: "Advice on your idea",
    detail: "A 90-minute working session with a written summary",
    from: "startup-advisory",
    href: "/services#design",
  },
];

/** What I sell, as a price list. Prices come from the packages, so they can't drift apart. */
export function Offers() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          What do you need?
        </h2>
        <ul className="mt-8 border-t">
          {offers.map((offer) => {
            const pkg = getPackageById(offer.from)!;
            return (
              <li key={offer.name} className="border-b">
                <Link
                  href={offer.href}
                  className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_1fr_16rem] sm:items-baseline sm:py-6"
                >
                  <span className="text-xl font-semibold tracking-tight group-hover:text-accent sm:text-2xl">
                    {offer.name}
                  </span>
                  <span className="text-muted-foreground">{offer.detail}</span>
                  <span className="font-medium sm:text-right">
                    {pkg.priceInKobo
                      ? `from ${formatPrice(pkg.priceInKobo, pkg.currency)}`
                      : "Quoted"}
                    {pkg.billing === "monthly" ? " a month" : ""}
                    <span
                      aria-hidden="true"
                      className="ml-3 inline-block text-accent transition-transform motion-safe:group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
