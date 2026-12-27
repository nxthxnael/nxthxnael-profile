"use client";

import Link from "next/link";

/**
 * Phone menu. The browser's popover closes on Escape or a tap outside and gives
 * focus back to the button; links close it by hand, since they don't reload the page.
 */
export function MobileMenu({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <>
      <button
        type="button"
        popoverTarget="mobile-menu"
        className="-mr-3 flex h-11 items-center px-3 text-sm font-medium sm:hidden"
      >
        Menu
      </button>
      <div
        id="mobile-menu"
        popover="auto"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a"))
            event.currentTarget.hidePopover();
        }}
        className="inset-x-0 bottom-auto top-16 m-0 w-full max-w-none border-0 border-b border-border bg-background px-6 pb-8 pt-2 text-foreground shadow-xl sm:hidden"
      >
        <nav aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex h-14 items-center border-b border-border text-2xl font-semibold tracking-tight"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-6 flex h-12 items-center justify-center rounded-full bg-accent font-medium text-accent-foreground"
          >
            Start a project
          </Link>
        </nav>
      </div>
    </>
  );
}
