"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/content/services";
import { navItems } from "@/lib/navigation";
import { siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  const closeAll = () => {
    setServicesOpen(false);
    setMobileOpen(false);
  };

  // Close the desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  // Lock page scroll while the mobile menu is open; close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo onClick={closeAll} />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) =>
              item.hasMenu ? (
                <li key={item.href} className="relative" ref={servicesRef}>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    ref={servicesButtonRef}
                    onClick={() => setServicesOpen((o) => !o)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-navy transition-colors hover:text-electric",
                      isActive(item.href) && "text-electric",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 transition-transform",
                        servicesOpen && "rotate-180",
                      )}
                    />
                  </button>
                  {servicesOpen && (
                    <div
                      id="services-menu"
                      className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-2"
                    >
                      <div className="rounded-xl border border-border bg-white p-3 shadow-lg">
                        <ul className="grid grid-cols-2 gap-1">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                onClick={closeAll}
                                className="flex gap-3 rounded-lg p-3 transition-colors hover:bg-cloud"
                              >
                                <s.icon
                                  aria-hidden="true"
                                  className="mt-0.5 size-5 shrink-0 text-electric"
                                />
                                <span>
                                  <span className="block text-sm font-semibold text-navy">
                                    {s.title}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/services"
                          onClick={closeAll}
                          className="mt-2 block rounded-lg bg-cloud px-3 py-2 text-sm font-medium text-electric hover:underline"
                        >
                          View all services
                        </Link>
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium text-navy transition-colors hover:text-electric",
                      isActive(item.href) && "text-electric",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/request-a-quote"
            className={cn(buttonVariants(), "hidden sm:inline-flex")}
          >
            Request a Quote
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            ref={menuButtonRef}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex size-11 items-center justify-center rounded-md text-navy hover:bg-cloud lg:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="size-6" />
            ) : (
              <Menu aria-hidden="true" className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white lg:hidden"
        >
          <ul className="mx-auto max-w-7xl divide-y divide-border px-4 sm:px-6">
            {navItems.map((item) =>
              item.hasMenu ? (
                <li key={item.href}>
                  <details className="group">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between py-3 text-base font-medium text-navy">
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-5 transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <ul className="pb-3 pl-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            onClick={closeAll}
                            className="flex min-h-11 items-center gap-3 py-2 text-sm text-slate-dark"
                          >
                            <s.icon
                              aria-hidden="true"
                              className="size-4 text-electric"
                            />
                            {s.title}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href="/services"
                          onClick={closeAll}
                          className="flex min-h-11 items-center py-2 text-sm font-medium text-electric"
                        >
                          View all services
                        </Link>
                      </li>
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center py-3 text-base font-medium text-navy",
                      isActive(item.href) && "text-electric",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mx-auto max-w-7xl space-y-3 px-4 py-6 sm:px-6">
            <Link
              href="/request-a-quote"
              onClick={closeAll}
              className={cn(buttonVariants({ size: "lg" }), "w-full")}
            >
              Request a Quote
            </Link>
            <a
              href={whatsappLink(
                `Hello ${siteConfig.shortName}, I'd like to discuss a project.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full",
              )}
            >
              Chat on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
