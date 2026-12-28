import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { currency, formatPrice } from "@/content/services";

const description = "Pay securely by card or M-Pesa through Paystack.";

type Props = { params: Promise<{ amount: string }> };

/** The price for a link like /pay/5000: whole shillings, up to the checkout's limit. */
async function getPrice({ params }: Props) {
  const { amount } = await params;
  if (!/^[1-9]\d*$/.test(amount) || Number(amount) > 1_000_000) notFound();
  return { amount, price: formatPrice(Number(amount) * 100, currency) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { price } = await getPrice(props);
  const title = `Pay ${price} to Nathanael Mutua`;
  return {
    title,
    description,
    // Setting openGraph here drops the inherited share image, so name it again.
    openGraph: { title, description, images: "/opengraph-image.png" },
    robots: { index: false },
  };
}

export default async function PayPage(props: Props) {
  const { amount, price } = await getPrice(props);

  return (
    <>
      <PageHeader
        eyebrow="Payment to Nathanael Mutua"
        title={price}
        description="Check the amount, then enter your email to pay by card or M-Pesa through Paystack."
      />

      <section className="px-6 py-16">
        <form
          action="/api/checkout"
          method="POST"
          className="mx-auto flex max-w-md flex-col gap-4"
        >
          <input type="hidden" name="kind" value="payment" />
          <input type="hidden" name="amount" value={amount} />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pay-email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="pay-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              aria-describedby="pay-email-hint"
              className="min-h-11 rounded-lg border border-border bg-card px-3 py-2 text-base text-card-foreground outline-none focus:border-accent"
            />
            <p id="pay-email-hint" className="text-xs text-muted-foreground">
              Paystack sends your receipt here. See the{" "}
              <Link href="/privacy" className="text-accent hover:underline">
                privacy notice
              </Link>
              .
            </p>
          </div>
          <button
            type="submit"
            className="min-h-11 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Pay {price}
          </button>
        </form>
      </section>
    </>
  );
}
