"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wind, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-shadow duration-300",
        scrolled && "shadow-sm"
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5">
          <Wind className="size-5 text-bris-green" aria-hidden />
          <span className="text-lg font-semibold tracking-tight">
            <span className="text-bris-blue">Bris</span>
            <span className="text-bris-deep"> Økonomi</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Hovednavigasjon">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-bris-light text-bris-deep"
                    : "text-bris-gray hover:bg-bris-light hover:text-bris-deep"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile menu */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden bg-bris-green text-white hover:bg-bris-green/90 md:inline-flex"
          >
            <Link href="/kontakt#book-mote">Book møte</Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Åpne meny">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:max-w-[280px]">
              <SheetHeader>
                <SheetTitle className="sr-only">Meny</SheetTitle>
                <SheetDescription className="sr-only">
                  Navigasjonsmeny for Bris Økonomi AS
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-1 pt-4" aria-label="Mobilnavigasjon">
                {navLinks.map(({ href, label }) => {
                  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-bris-light text-bris-deep"
                          : "text-bris-gray hover:bg-bris-light hover:text-bris-deep"
                      )}
                    >
                      {label}
                    </Link>
                  );
                })}
                <div className="mt-4 border-t border-border pt-4">
                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-bris-green text-white hover:bg-bris-green/90"
                  >
                    <Link href="/kontakt#book-mote" onClick={() => setMobileOpen(false)}>
                      Book møte
                    </Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
