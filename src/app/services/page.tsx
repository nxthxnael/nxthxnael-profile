import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import {
  servicePackages,
  formatPrice,
  freeCareMonths,
  getPackageById,
  type ServicePackage,
} from "@/content/services";
import { termsVersion } from "@/content/terms";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Fixed-price websites, online shops, monthly care plans, design and product advice from a developer in Nairobi. See website prices and book online.",
};

const categories: ServicePackage["category"][] = [
  "Websites and web apps",
  "Design and advice",
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Clear prices, booked online."
        description="Pick a package and pay online, or tell me what you need and I'll quote it."
      />

      {categories.map((category) => {
        const packages = servicePackages.filter(
          (pkg) => pkg.category === category,
        );
        const once = packages.filter((pkg) => pkg.billing !== "monthly");
        const monthly = packages.filter((pkg) => pkg.billing === "monthly");

        return (
          <section
            key={category}
            className="px-6 py-14 not-first-of-type:border-t"
          >
            <div className="mx-auto max-w-6xl">
              <h2
                id={category === "Design and advice" ? "design" : undefined}
                className="scroll-mt-24 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {category}
              </h2>
              {monthly.length > 0 ? (
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  Founding rates for my first 5 clients. Starter and Business
                  sites can add Care with the first {freeCareMonths} months
                  free.
                </p>
              ) : null}
              <PackageGrid packages={once} />

              {monthly.length > 0 ? (
                <>
                  <h3
                    id="care"
                    className="mt-14 scroll-mt-24 text-xl font-semibold tracking-tight"
                  >
                    Monthly care plans
                  </h3>
                  <p className="mt-2 max-w-2xl text-muted-foreground">
                    Billed monthly. Cancel any time after any minimum term.
                    Unused hours don&apos;t roll over, and extra work is quoted
                    separately.
                  </p>
                  <PackageGrid packages={monthly} />
                </>
              ) : null}
            </div>
          </section>
        );
      })}

      <section className="border-t border-border px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <p className="max-w-xl text-xl font-semibold tracking-tight">
            Not sure which one fits? Describe the problem and I&apos;ll suggest
            the smallest thing that solves it.
          </p>
          <Link
            href="/contact"
            className="flex h-12 items-center rounded-full bg-accent px-6 font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Ask me first
          </Link>
        </div>
      </section>
    </>
  );
}

function PackageGrid({ packages }: { packages: ServicePackage[] }) {
  return (
    <div
      className={`mt-6 grid items-start gap-5 sm:grid-cols-2 ${
        packages.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} />
      ))}
    </div>
  );
}

const buttonClass =
  "flex h-11 w-full cursor-pointer list-none items-center justify-center rounded-full px-5 text-sm font-medium transition-opacity hover:opacity-90 [&::-webkit-details-marker]:hidden";

function PackageCard({ pkg }: { pkg: ServicePackage }) {
  const price = pkg.priceInKobo
    ? formatPrice(pkg.priceInKobo, pkg.currency)
    : "Quoted";

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border bg-card p-6 ${
        pkg.recommended ? "border-accent!" : ""
      }`}
    >
      <h4 className="font-semibold text-card-foreground">
        {pkg.name}
        {pkg.recommended ? (
          <span className="ml-2 rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
            Recommended
          </span>
        ) : null}
      </h4>
      <p className="mt-3 text-2xl font-semibold tracking-tight">
        {pkg.bookCall && pkg.priceInKobo ? (
          <span className="text-sm font-normal text-muted-foreground">
            from{" "}
          </span>
        ) : null}
        {price}
        {pkg.billing === "monthly" ? (
          <span className="text-sm font-normal text-muted-foreground">
            {" "}
            a month
          </span>
        ) : null}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{pkg.description}</p>
      <ul className="mb-6 mt-4 flex list-disc flex-col gap-1.5 pl-4 text-sm marker:text-accent">
        {pkg.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      {pkg.bookCall ? (
        <Link
          href={`/contact?topic=${pkg.bookCall}`}
          className={`${buttonClass} mt-auto border border-accent! text-accent`}
        >
          {pkg.priceInKobo ? "Book a call" : "Ask for a quote"}
        </Link>
      ) : (
        // One checkout open at a time: details with the same name close each other.
        <details name="checkout" className="group mt-auto">
          <summary
            className={`${buttonClass} bg-accent text-accent-foreground group-open:mb-2 group-open:justify-start group-open:bg-transparent group-open:px-0 group-open:text-muted-foreground`}
          >
            <span className="group-open:hidden">
              {pkg.billing === "monthly" ? "Subscribe" : "Book this"}
            </span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <CheckoutForm pkg={pkg} price={price} />
        </details>
      )}
    </div>
  );
}

function CheckoutForm({ pkg, price }: { pkg: ServicePackage; price: string }) {
  return (
    <form action="/api/checkout" method="POST" className="flex flex-col gap-3">
      <input type="hidden" name="kind" value="package" />
      <input type="hidden" name="packageId" value={pkg.id} />
      <input type="hidden" name="termsVersion" value={termsVersion} />
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Email for your receipt
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="h-11 rounded-lg border border-border bg-background px-3 text-base font-normal outline-none focus:border-accent! focus:ring-2 focus:ring-accent/30"
        />
      </label>
      {pkg.offersCare ? <AddCareCheckbox /> : null}
      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          name="acceptTerms"
          required
          className="mt-1 shrink-0"
        />
        <span>
          I agree to the{" "}
          <Link
            href="/terms"
            target="_blank"
            className="text-accent hover:underline"
          >
            terms
          </Link>{" "}
          and have read the{" "}
          <Link
            href="/privacy"
            target="_blank"
            className="text-accent hover:underline"
          >
            privacy notice
          </Link>
          .
        </span>
      </label>
      <button
        type="submit"
        className={`${buttonClass} bg-accent text-accent-foreground`}
      >
        Pay {price}
        {pkg.billing === "monthly" ? " a month" : ""}
      </button>
    </form>
  );
}

function AddCareCheckbox() {
  const care = getPackageById("care-plan");
  if (!care) return null;

  return (
    <label className="flex items-start gap-2 text-sm text-muted-foreground">
      <input type="checkbox" name="addCare" className="mt-1 shrink-0" />
      <span>
        Add Care: first {freeCareMonths} months free, then{" "}
        {formatPrice(care.priceInKobo, care.currency)}/mo on the same card.
        Cancel any time.
      </span>
    </label>
  );
}
