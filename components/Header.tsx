"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useWaitlist } from "@/components/WaitlistModal";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openModal } = useWaitlist();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Oferta", href: "#oferta" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[var(--color-bg)] transition-all duration-300 ${
        scrolled ? "shadow-md py-3" : "py-5 border-b border-[var(--color-bg-alt)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#"
          className="text-2xl font-bold tracking-wider font-[family-name:var(--font-heading)] text-[var(--color-text)] hover:opacity-95 transition-opacity flex items-center gap-2"
        >
          AURA
          <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-cta)] glow-sm" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={openModal}
            className="px-5 py-2.5 rounded-full bg-[var(--color-cta)] text-[var(--color-text)] font-semibold text-sm transition-transform hover:scale-105 glow cursor-pointer"
          >
            Garantir Aura
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[var(--color-text)] focus:outline-none cursor-pointer"
          aria-label="Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[var(--color-bg)] border-b border-[var(--color-bg-alt)] shadow-lg py-4 px-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)] py-1 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openModal();
            }}
            className="mt-2 text-center py-3 rounded-full bg-[var(--color-cta)] text-[var(--color-text)] font-semibold text-sm glow cursor-pointer"
          >
            Garantir Aura
          </button>
        </div>
      )}
    </header>
  );
}
