"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { label: t("nav.experience"), href: "/#experience" },
    { label: t("nav.projects"), href: "/#selected-work" },
    { label: t("nav.skills"), href: "/#skills" },
    { label: t("nav.contact"), href: "/#contact" },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    const desktopViewport = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = () => {
      if (desktopViewport.matches) setIsMenuOpen(false);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopViewport.addEventListener("change", handleViewportChange);
    handleViewportChange();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopViewport.removeEventListener("change", handleViewportChange);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="relative flex items-center justify-between section-padding py-4 md:py-6 w-full"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsMenuOpen(false);
        }
      }}
    >
      <a
        href="#main-content"
        className="absolute left-4 top-2 z-[100] -translate-y-16 rounded-md bg-[var(--accent-cyan)] px-4 py-2 text-sm font-semibold text-[var(--bg-primary)] transition-transform focus:translate-y-0"
      >
        {language === "ko" ? "본문으로 건너뛰기" : "Skip to main content"}
      </a>
      <Link
        href="/"
        className="font-mono text-base md:text-lg font-bold text-[var(--accent-cyan)]"
      >
        &gt; taejun_
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">
        <nav
          className="flex gap-6 lg:gap-8"
          aria-label={language === "ko" ? "주요 메뉴" : "Main navigation"}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 ml-4 pl-4 border-l border-[var(--bg-surface)]">
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:bg-[var(--bg-surface)] transition-colors"
            aria-label={
              language === "ko"
                ? "언어 전환, 현재 KO"
                : "Switch language, current EN"
            }
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span className="font-mono text-xs font-medium uppercase">
              {language}
            </span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:bg-[var(--bg-surface)] transition-colors"
            aria-label={language === "ko" ? "테마 전환" : "Switch theme"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Controls */}
      <div className="flex items-center gap-1 md:hidden">
        <button
          type="button"
          onClick={toggleLanguage}
          className="flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
          aria-label={
            language === "ko"
              ? "언어 전환, 현재 KO"
              : "Switch language, current EN"
          }
        >
          <span className="font-mono text-xs font-medium uppercase">
            {language}
          </span>
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
          aria-label={language === "ko" ? "테마 전환" : "Switch theme"}
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Moon className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          ref={menuButtonRef}
          className="flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={
            isMenuOpen
              ? language === "ko"
                ? "메뉴 닫기"
                : "Close menu"
              : language === "ko"
                ? "메뉴 열기"
                : "Open menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="absolute top-16 left-0 right-0 z-50 flex flex-col gap-2 p-4 bg-[var(--bg-surface)] border-b border-[var(--bg-inset)] md:hidden"
          aria-label={language === "ko" ? "모바일 메뉴" : "Mobile navigation"}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="font-mono text-sm text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors py-3 px-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
