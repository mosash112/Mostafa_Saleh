"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";

const links = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Read the saved theme after hydration so server and client markup match.
  useEffect(() => {
    setIsDarkMode(localStorage.getItem("theme") === "dark");
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode, mounted]);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  // Highlight the link of the section that is currently in view.
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        setActive("contact");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`w-full backdrop-blur-md z-[100] sticky top-0 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-background/60 border-border/30 shadow-sm"
          : "bg-background/95 border-border/40"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-0 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="text-xl md:text-2xl font-outfit font-bold tracking-tight">
          Mostafa A. Saleh
        </a>

        <nav aria-label="Main" className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === l.id
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:text-foreground hover:bg-accent"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            onClick={toggleTheme}
            variant="ghost"
            aria-label="Toggle dark mode"
            className="h-10 w-10 p-0"
          >
            <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} size="lg" />
          </Button>

          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open menu"
                className="h-10 w-10 flex items-center justify-center rounded-md hover:bg-accent"
              >
                <FontAwesomeIcon icon={faBars} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 glass-card border-border/50">
                {links.map((l) => (
                  <DropdownMenuItem
                    key={l.id}
                    asChild
                    className="focus:bg-primary focus:text-primary-foreground font-medium"
                  >
                    <a
                      href={`#${l.id}`}
                      onClick={(e) => {
                        // The open menu locks scrolling and the browser's own anchor
                        // jump gets lost, so scroll once the menu has closed.
                        e.preventDefault();
                        history.pushState(null, "", `#${l.id}`);
                        setTimeout(
                          () =>
                            document
                              .getElementById(l.id)
                              ?.scrollIntoView({ behavior: "smooth" }),
                          120
                        );
                      }}
                    >
                      {l.label}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
