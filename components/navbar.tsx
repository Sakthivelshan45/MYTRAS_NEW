"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Menu, X } from "lucide-react";

type SimpleLink = {
  label: string;
  href: string;
};

type NavigationItem =
  | (SimpleLink & { kind: "link" })
  | { label: string; kind: "dropdown"; menu: "services" | "collections" };

const navigationLinks: NavigationItem[] = [
  { label: "Home", href: "/", kind: "link" },
  { label: "Services", kind: "dropdown", menu: "services" },
  { label: "Collections", kind: "dropdown", menu: "collections" },
  { label: "Custom Stitching", href: "/customization", kind: "link" },
  { label: "About Sudha", href: "/about", kind: "link" },
  { label: "Find the Studio", href: "/contact", kind: "link" },
];

const serviceLinks: SimpleLink[] = [
  { label: "Bridal Blouses", href: "/services/bridal-and-festive" },
  { label: "Aari Work", href: "/services/custom-blouses" },
  { label: "Designer Back Necks", href: "/services/custom-blouses" },
  { label: "Festive Wear", href: "/services/bridal-and-festive" },
  { label: "Alterations", href: "/services/alterations" },
];

const collectionLinks: SimpleLink[] = [
  { label: "Sarees", href: "/categories/sarees" },
  { label: "Lehengas", href: "/categories/lehengas" },
  { label: "Kids Wear", href: "/categories/kids-wear" },
];

function isCurrentRoute(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

function linksForMenu(menu: "services" | "collections") {
  return menu === "services" ? serviceLinks : collectionLinks;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "collections" | null>(null);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 50);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  function closeMenu() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  function renderSimpleLink(item: SimpleLink, mobile = false, dropdown = false) {
    const isActive = isCurrentRoute(pathname, item.href);
    return (
      <Link
        aria-current={isActive ? "page" : undefined}
        className={`${dropdown ? "navbar-dropdown-link" : mobile ? "navbar-mobile-link" : "navbar-link"} ${isActive ? "is-active" : ""}`}
        href={item.href}
        key={`${mobile ? "mobile-" : ""}${item.label}`}
        onClick={closeMenu}
      >
        {item.label}
      </Link>
    );
  }

  function renderDesktopDropdown(menu: "services" | "collections", label: string) {
    const isOpen = openDropdown === menu;
    const isActive = menu === "services"
      ? pathname === "/services" || pathname.startsWith("/services/")
      : pathname.startsWith("/collections") || pathname.startsWith("/categories") || pathname.startsWith("/products");
    const dropdownId = `navbar-${menu}-dropdown`;

    return (
      <div
        className="navbar-dropdown"
        key={menu}
        onMouseEnter={() => setOpenDropdown(menu)}
        onMouseLeave={() => setOpenDropdown(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setOpenDropdown(null);
          }
        }}
        onFocus={() => setOpenDropdown(menu)}
      >
        <button
          aria-controls={dropdownId}
          aria-expanded={isOpen}
          className={`navbar-link inline-flex items-center gap-1.5 ${isOpen || isActive ? "is-active" : ""}`}
          onClick={() => setOpenDropdown(isOpen ? null : menu)}
          type="button"
        >
          {label}
          <ArrowDown aria-hidden="true" className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} size={12} />
        </button>
        <div
          aria-hidden={!isOpen}
          className={`navbar-dropdown-panel ${isOpen ? "is-open" : ""}`}
          id={dropdownId}
          inert={!isOpen}
        >
          {linksForMenu(menu).map((item) => renderSimpleLink(item, false, true))}
        </div>
      </div>
    );
  }

  function renderMobileDropdown(menu: "services" | "collections", label: string) {
    const isOpen = openDropdown === menu;
    const dropdownId = `navbar-mobile-${menu}-dropdown`;

    return (
      <div key={menu}>
        <button
          aria-controls={dropdownId}
          aria-expanded={isOpen}
          className="navbar-mobile-link flex w-full items-center justify-between text-left"
          onClick={() => setOpenDropdown(isOpen ? null : menu)}
          type="button"
        >
          {label}
          <ArrowDown aria-hidden="true" className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} size={17} />
        </button>
        <div aria-hidden={!isOpen} className="navbar-mobile-submenu" id={dropdownId} inert={!isOpen}>
          {linksForMenu(menu).map((item) => renderSimpleLink(item, true))}
        </div>
      </div>
    );
  }

  const isSolid = !isHome || isScrolled || menuOpen;

  return (
    <header className={`navbar ${isSolid ? "is-solid" : "is-transparent"}`}>
      <div className="navbar-inner">
        <Link aria-label="MYTRAS Design Studio home" className="navbar-logo" href="/" onClick={closeMenu}>
          <Image alt="MYTRAS Design Studio" fill priority sizes="64px" src="/logo.png" />
        </Link>

        <nav aria-label="Main navigation" className="navbar-desktop-nav">
          {navigationLinks.map((item) =>
            item.kind === "link"
              ? renderSimpleLink(item)
              : renderDesktopDropdown(item.menu, item.label)
          )}
        </nav>

        <Link className="navbar-link navbar-desktop-visit-link" href="/book-appointment">
          Plan a visit
          <ArrowRight aria-hidden="true" className="navbar-visit-arrow" size={14} />
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="navbar-menu-toggle md:hidden"
          onClick={() => {
            setMenuOpen((isOpen) => !isOpen);
            setOpenDropdown(null);
          }}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={25} /> : <Menu aria-hidden="true" size={25} />}
        </button>
      </div>

      <div
        aria-hidden={!menuOpen}
        className={`navbar-mobile-backdrop md:hidden ${menuOpen ? "is-open" : ""}`}
        inert={!menuOpen}
      >
        <button
          aria-label="Close navigation menu"
          className="absolute inset-0 h-full w-full cursor-default"
          onClick={closeMenu}
          tabIndex={-1}
          type="button"
        />
        <div className={`navbar-mobile-panel ${menuOpen ? "is-open" : ""}`}>
          <div className="flex items-center justify-between border-b border-white/15 px-6 py-5">
            <Link aria-label="MYTRAS Design Studio home" className="navbar-logo" href="/" onClick={closeMenu}>
              <Image alt="MYTRAS Design Studio" fill sizes="64px" src="/logo.png" />
            </Link>
            <button aria-label="Close navigation menu" className="navbar-menu-toggle" onClick={closeMenu} type="button">
              <X aria-hidden="true" size={25} />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="navbar-mobile-links">
            {navigationLinks.map((item) =>
              item.kind === "link"
                ? renderSimpleLink(item, true)
                : renderMobileDropdown(item.menu, item.label)
            )}
          </nav>
          <div className="mt-auto border-t border-white/15 p-6">
            <Link className="navbar-mobile-visit-link" href="/book-appointment" onClick={closeMenu}>
              Plan a visit
              <ArrowRight aria-hidden="true" className="navbar-visit-arrow" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
