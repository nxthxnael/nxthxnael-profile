import Image from "next/image";
import type { Screen } from "@/content/projects";

const sizes = {
  desktop: { width: 1600, height: 1000 },
  phone: { width: 640, height: 1385 },
};

export function ProjectScreen({
  screen,
  className = "",
}: {
  screen: Screen;
  className?: string;
}) {
  return (
    <Image
      src={`/work/${screen.src}.webp`}
      alt={screen.alt}
      {...sizes[screen.kind]}
      sizes={
        screen.kind === "phone"
          ? "(min-width: 640px) 360px, 60vw"
          : "(min-width: 1152px) 1152px, 100vw"
      }
      className={`h-auto outline outline-(--ink)/15 ${screen.kind === "phone" ? "rounded-3xl" : "rounded-lg"} ${className}`}
    />
  );
}
