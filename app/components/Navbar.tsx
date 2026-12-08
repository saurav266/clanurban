"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  {
    name: "Our Businesses",
    href: "/businesses",
    dropdown: [
      { name: "Clan Fresh", href: "/businesses/clan-fresh" },
      { name: "Tanggy", href: "/businesses/tanggy" },
    ],
  },
  { name: "Technology", href: "/technology" },
  { name: "Our Vision", href: "/vision" },
  { name: "Partner With Us", href: "/partner" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-6 px-5 lg:px-8">
        {/* OFFICIAL BRAND LOGO */}
        <Link href="/" className="shrink-0" onClick={closeMenu}>
          <img
            src="/images/clan-urban-logo.png"
            alt="Clan Urban Private Limited"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden h-full items-center gap-5 xl:gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href) && item.href !== "/#partner";

            if (item.dropdown) {
              return (
                <div
                  key={item.name}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    className={`relative flex cursor-pointer items-center gap-1 whitespace-nowrap text-[13px] font-semibold transition-colors hover:text-cu-forest ${
                      isActive ? "text-cu-forest" : "text-cu-ink/85"
                    }`}
                  >
                    {item.name}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                    {isActive && (
                      <span className="absolute -bottom-2.5 left-0 h-[3px] w-full rounded-full bg-[#a7eb36]" />
                    )}
                  </button>

                  <div
                    className={`absolute left-0 top-[68px] w-48 rounded-xl border border-cu-border bg-white p-2 shadow-xl transition-all duration-200 ${
                      dropdownOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-2 opacity-0"
                    }`}
                  >
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={closeMenu}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[13px] font-semibold text-cu-ink transition-colors hover:bg-cu-lime-soft hover:text-cu-forest"
                      >
                        <span>{sub.name}</span>
                        <ArrowRight size={13} />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <div key={item.name} className="relative flex h-full items-center">
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className={`relative whitespace-nowrap text-[13px] font-semibold transition-colors hover:text-cu-forest ${
                    isActive ? "text-cu-forest" : "text-cu-ink/85"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute -bottom-2.5 left-0 h-[3px] w-full rounded-full bg-[#a7eb36]" />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* DESKTOP CTA */}
        <Link
          href="/contact"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-[#113d2a] px-6 py-2.5 text-[13px] font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-cu-forest lg:inline-flex"
        >
          Get in Touch
          <ArrowRight size={15} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-cu-ink lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {menuOpen && (
        <div className="border-t border-cu-border bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <div key={item.name}>
                {item.dropdown ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-expanded={dropdownOpen}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-cu-ink hover:bg-cu-lime-soft hover:text-cu-forest"
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div className="ml-4 flex flex-col gap-1 border-l border-cu-border pl-3">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={closeMenu}
                          className="block rounded-lg px-3 py-1.5 text-xs font-semibold text-cu-muted hover:text-cu-forest"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-cu-ink hover:bg-cu-lime-soft hover:text-cu-forest"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}

            <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-cu-forest-dark px-5 py-3 text-sm font-bold text-white"
            >
              Get in Touch
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
