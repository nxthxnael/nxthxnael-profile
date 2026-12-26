import Image from "next/image";
import type { Screen } from "@/content/projects";

const dimensions = {
  desktop: { width: 1600, height: 1000 },
  phone: { width: 640, height: 1385 },
};

export function ProjectScreen({
  screen,
  className = "",
  sizes = screen.kind === "phone"
    ? "(min-width: 640px) 360px, 60vw"
    : "(min-width: 1152px) 1152px, 100vw",
}: {
  screen: Screen;
  className?: string;
  /** How wide the picture is drawn. Defaults to its width on a project page. */
  sizes?: string;
}) {
  return (
    <Image
      src={`/work/${screen.src}.webp`}
      alt={screen.alt}
      {...dimensions[screen.kind]}
      sizes={sizes}
      className={`h-auto outline outline-(--ink)/15 ${screen.kind === "phone" ? "rounded-3xl" : "rounded-lg"} ${className}`}
    />
  );
}
