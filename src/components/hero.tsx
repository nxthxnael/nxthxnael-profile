import Link from "next/link";

const roles = ["Developer", "Designer", "Entrepreneur"];

// Short, verifiable proof points, shown as chips under the buttons.
const proof = [
  "IT Intern (SAP) at NCBA Group",
  "GITEX 2026 contender",
  "2× Star Performer, Excelerate",
];

export function Hero() {
  return (
    <section className="relative flex min-h-[70dvh] flex-col items-center justify-center overflow-hidden bg-grid bg-glow px-6 py-16 short:pb-16 short:pt-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center short:gap-4">
        <span className="motion-safe:animate-fade-up rounded-full border border-border bg-card px-4 py-1 text-xs font-medium text-muted-foreground">
          Hi, I&apos;m Nathanael Mutua (nxthxnael)
        </span>

        <h1 className="motion-safe:animate-fade-up motion-safe:[animation-delay:80ms] text-glow-gradient text-balance text-4xl font-semibold tracking-tight short:text-3xl sm:text-6xl sm:short:text-5xl">
          I build products, design experiences, and ship businesses.
        </h1>

        <p className="motion-safe:animate-fade-up motion-safe:[animation-delay:160ms] max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
          {roles.join(" · ")} in Nairobi. I take ideas from a blank canvas to
          something people actually use.
        </p>

        <div className="motion-safe:animate-fade-up motion-safe:[animation-delay:240ms] mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/work"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            View my work
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
          >
            Get in touch
          </Link>
        </div>

        <ul className="motion-safe:animate-fade-up motion-safe:[animation-delay:320ms] mt-2 flex flex-wrap justify-center gap-2">
          {proof.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#selected-work"
        className="motion-safe:animate-fade-up motion-safe:[animation-delay:400ms] absolute bottom-6 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        Selected work ↓
      </a>
    </section>
  );
}
