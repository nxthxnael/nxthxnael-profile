import Link from "next/link";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 px-6 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3">
        <Link
          href="/"
          className="mr-auto flex h-11 shrink-0 items-center font-semibold tracking-tight sm:mr-6"
        >
          nxthxnael
        </Link>
        <nav
          aria-label="Main"
          className="mr-auto hidden items-center gap-6 text-sm sm:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
        <Link
          href="/contact"
          className="hidden h-10 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 sm:flex"
        >
          Start a project
        </Link>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
