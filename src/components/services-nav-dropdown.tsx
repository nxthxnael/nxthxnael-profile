"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const items = [
  { href: "/services", label: "Packages" },
  { href: "/support", label: "Support Me" },
];

type NavItem = { href: string; label: string };

/**
 * Services menu on wider screens. Below `sm` it also carries the main links
 * (`pageLinks`) as a single "Menu", since they don't fit inline on a phone.
 */
export function ServicesNavDropdown({ pageLinks = [] }: { pageLinks?: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        // Hand focus back to the button so keyboard users keep their place.
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative shrink-0 text-xs text-muted-foreground sm:text-sm"
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex shrink-0 items-center gap-1 transition-colors hover:text-foreground"
      >
        <span className="hidden sm:inline">Services &amp; Payments</span>
        <span className="sm:hidden">Menu</span>
        <ChevronIcon
          className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-lg"
        >
          {pageLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm text-card-foreground transition-colors hover:bg-muted sm:hidden"
            >
              {item.label}
            </Link>
          ))}
          {pageLinks.length > 0 ? (
            <div role="separator" className="my-1 border-t border-border sm:hidden" />
          ) : null}
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm text-card-foreground transition-colors hover:bg-muted sm:py-2"
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
