import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Use `dark` on dark backgrounds (footer). Default is light (header). */
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "light", className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center focus-visible:outline-none", className)}
      aria-label="Bris Økonomi – gå til forsiden"
    >
      <Image
        src="/logo.png"
        alt="Bris Økonomi AS"
        width={160}
        height={52}
        priority
        className={cn(
          "h-10 w-auto",
          variant === "dark" && "brightness-0 invert"
        )}
      />
    </Link>
  );
}
