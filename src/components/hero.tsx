import Link from "next/link";
import { formatPrice, getPackageById } from "@/content/services";
import s from "./hero.module.css";

/** The share image as a page: my name cut in two by the edges, the offer between the halves. */
export function Hero() {
  const starter = getPackageById("starter-site")!;

  return (
    <section className={s.hero}>
      <div className={s.name}>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Nathanael Mutua
        </h1>
        <p className="mt-3 text-base text-[#b9bfdc] sm:text-xl">
          Software engineer, designer and entrepreneur in Nairobi
        </p>
      </div>

      <p aria-hidden="true" className={`${s.word} ${s.start}`}>
        nxthx
      </p>
      <div className={s.offer}>
        <p className="text-balance text-2xl font-medium leading-snug sm:text-4xl">
          I build products, design experiences, and ship businesses.
        </p>
        <p className="mt-4 text-[#b9bfdc]">
          Websites from {formatPrice(starter.priceInKobo, starter.currency)}.
          Web apps, design and care plans too.
        </p>
        <div className="mt-7 flex flex-wrap gap-3 lg:justify-end">
          <Link
            href="/contact"
            className="flex h-12 items-center rounded-full bg-white px-7 font-medium text-[#0b1020] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Start a project
          </Link>
          <Link
            href="/work"
            className="flex h-12 items-center rounded-full border border-white/40! px-7 font-medium transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            See the work
          </Link>
        </div>
      </div>

      <p aria-hidden="true" className={`${s.word} ${s.end}`}>
        nael
      </p>
    </section>
  );
}
