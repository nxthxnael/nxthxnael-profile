// These are promises: each one comes from content/terms.mdx. Change them together.
const steps = [
  {
    name: "Kick-off",
    detail:
      "You pay, and within two business days I confirm the details and tell you what to send.",
  },
  {
    name: "Draft",
    detail:
      "You get a private link to the design, so you can open it on your own phone.",
  },
  {
    name: "Your changes",
    detail:
      "Send one list per round. Your package says how many rounds are included.",
  },
  {
    name: "Launch",
    detail:
      "It goes live on a domain registered in your name. For 30 days, I fix anything that isn't as agreed for free.",
  },
];

export function Process() {
  return (
    <section className="border-t px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          How a website gets made
        </h2>
        <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.name} className="border-t-2 border-accent! pt-4">
              <h3 className="text-lg font-semibold">{step.name}</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
