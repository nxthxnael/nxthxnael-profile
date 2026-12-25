import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  robots: { index: false },
  title: "Checkout canceled",
};

const errorMessages: Record<string, string> = {
  not_configured:
    "Payments for this package aren't set up yet — please get in touch instead.",
  checkout_failed:
    "Something went wrong starting your payment. Please try again in a moment.",
  unknown_package: "That package couldn't be found.",
  invalid_amount: "Please enter a valid amount.",
  invalid_email: "Please enter a valid email address.",
  terms_required: "Please agree to the terms before checking out.",
  terms_changed: "The terms changed since you opened the page. Please review them and check out again.",
  invalid_request: "That request wasn't valid.",
  rate_limited: "Too many attempts — please wait a minute and try again.",
};

export default async function ServicesCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const message =
    (error && errorMessages[error]) ??
    "Checkout was canceled — no payment was made.";

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-32 text-center">
      <p className="text-sm font-medium text-muted-foreground">Checkout</p>
      <h1 className="text-glow-gradient text-3xl font-semibold tracking-tight sm:text-4xl">
        Not completed
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      <Link
        href="/services"
        className="mt-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
      >
        Back to services
      </Link>
    </section>
  );
}
